import db from "#db/client";

export async function createClass(name, description, instructorId, dateTime, duration, capacity, price) {
  const sql = `
    INSERT INTO classes
      (name, description, instructor_id, date_time, duration, capacity, price)
    VALUES
      ($1, $2, $3, $4, $5, $6, $7)
    RETURNING *
  `;
  const {
    rows: [classData],
  } = await db.query(sql, [name, description, instructorId, dateTime, duration, capacity, price]);
  return classData;
}

export async function getAllClasses() {
  const sql = `
    SELECT 
      c.*,
      u.first_name as instructor_first_name,
      u.last_name as instructor_last_name,
      u.email as instructor_email
    FROM classes c
    JOIN users u ON c.instructor_id = u.id
    ORDER BY c.date_time ASC
  `;
  const { rows } = await db.query(sql);
  return rows;
}

export async function getClassById(id) {
  const sql = `
    SELECT 
      c.*,
      u.first_name as instructor_first_name,
      u.last_name as instructor_last_name,
      u.email as instructor_email
    FROM classes c
    JOIN users u ON c.instructor_id = u.id
    WHERE c.id = $1
  `;
  const {
    rows: [classData],
  } = await db.query(sql, [id]);
  return classData;
}

export async function updateClass(id, updates) {
  const fields = [];
  const values = [];
  let paramCount = 1;

  // Build dynamic update query
  for (const [key, value] of Object.entries(updates)) {
    if (['name', 'description', 'instructor_id', 'date_time', 'duration', 'capacity', 'price'].includes(key)) {
      fields.push(`${key} = $${paramCount}`);
      values.push(value);
      paramCount++;
    }
  }

  if (fields.length === 0) return null;

  fields.push(`updated_at = CURRENT_TIMESTAMP`);
  values.push(id);

  const sql = `
    UPDATE classes
    SET ${fields.join(', ')}
    WHERE id = $${paramCount}
    RETURNING *
  `;

  const {
    rows: [classData],
  } = await db.query(sql, values);
  return classData;
}

export async function deleteClass(id) {
  const sql = `
    DELETE FROM classes
    WHERE id = $1
    RETURNING *
  `;
  const {
    rows: [classData],
  } = await db.query(sql, [id]);
  return classData;
}

export async function getClassesByInstructor(instructorId) {
  const sql = `
    SELECT *
    FROM classes
    WHERE instructor_id = $1
    ORDER BY date_time ASC
  `;
  const { rows } = await db.query(sql, [instructorId]);
  return rows;
}
