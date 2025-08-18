import db from "#db/client";
import bcrypt from "bcrypt";

export async function createUser(firstName, lastName, email, password, role = 'member') {
  const sql = `
    INSERT INTO users
      (first_name, last_name, email, password, role)
    VALUES
      ($1, $2, $3, $4, $5)
    RETURNING id, first_name, last_name, email, role, created_at
  `;
  const hashedPassword = await bcrypt.hash(password, 10);
  const {
    rows: [user],
  } = await db.query(sql, [firstName, lastName, email, hashedPassword, role]);
  return user;
}

export async function getUserByEmailAndPassword(email, password) {
  const sql = `
    SELECT *
    FROM users
    WHERE email = $1
  `;
  const {
    rows: [user],
  } = await db.query(sql, [email]);
  if (!user) return null;

  const isValid = await bcrypt.compare(password, user.password);
  if (!isValid) return null;

  // Don't return password
  const { password: _, ...userWithoutPassword } = user;
  return userWithoutPassword;
}

export async function getUserById(id) {
  const sql = `
    SELECT id, first_name, last_name, email, role, created_at, updated_at
    FROM users
    WHERE id = $1
  `;
  const {
    rows: [user],
  } = await db.query(sql, [id]);
  return user;
}

export async function updateUser(id, updates) {
  const fields = [];
  const values = [];
  let paramCount = 1;

  // Build dynamic update query
  for (const [key, value] of Object.entries(updates)) {
    if (key === 'password') {
      fields.push(`${key} = $${paramCount}`);
      values.push(await bcrypt.hash(value, 10));
    } else if (['first_name', 'last_name', 'email', 'role'].includes(key)) {
      fields.push(`${key} = $${paramCount}`);
      values.push(value);
    }
    paramCount++;
  }

  if (fields.length === 0) return null;

  fields.push(`updated_at = CURRENT_TIMESTAMP`);
  values.push(id);

  const sql = `
    UPDATE users
    SET ${fields.join(', ')}
    WHERE id = $${paramCount}
    RETURNING id, first_name, last_name, email, role, created_at, updated_at
  `;

  const {
    rows: [user],
  } = await db.query(sql, values);
  return user;
}
