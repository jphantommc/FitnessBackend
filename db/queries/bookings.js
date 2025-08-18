import db from "#db/client";

export async function createBooking(userId, classId, status = 'confirmed') {
  const sql = `
    INSERT INTO bookings
      (user_id, class_id, status)
    VALUES
      ($1, $2, $3)
    RETURNING *
  `;
  const {
    rows: [booking],
  } = await db.query(sql, [userId, classId, status]);
  return booking;
}

export async function getBookingById(id) {
  const sql = `
    SELECT 
      b.*,
      u.first_name, u.last_name, u.email,
      c.name as class_name, c.date_time, c.duration
    FROM bookings b
    JOIN users u ON b.user_id = u.id
    JOIN classes c ON b.class_id = c.id
    WHERE b.id = $1
  `;
  const {
    rows: [booking],
  } = await db.query(sql, [id]);
  return booking;
}

export async function getBookingsByUser(userId) {
  const sql = `
    SELECT 
      b.*,
      c.name as class_name, c.date_time, c.duration, c.price,
      i.first_name as instructor_first_name, i.last_name as instructor_last_name
    FROM bookings b
    JOIN classes c ON b.class_id = c.id
    JOIN users i ON c.instructor_id = i.id
    WHERE b.user_id = $1
    ORDER BY c.date_time ASC
  `;
  const { rows } = await db.query(sql, [userId]);
  return rows;
}

export async function getBookingsByClass(classId) {
  const sql = `
    SELECT 
      b.*,
      u.first_name, u.last_name, u.email
    FROM bookings b
    JOIN users u ON b.user_id = u.id
    WHERE b.class_id = $1
    ORDER BY b.booking_date ASC
  `;
  const { rows } = await db.query(sql, [classId]);
  return rows;
}

export async function updateBookingStatus(id, status) {
  const sql = `
    UPDATE bookings
    SET status = $1, updated_at = CURRENT_TIMESTAMP
    WHERE id = $2
    RETURNING *
  `;
  const {
    rows: [booking],
  } = await db.query(sql, [status, id]);
  return booking;
}

export async function deleteBooking(id) {
  const sql = `
    DELETE FROM bookings
    WHERE id = $1
    RETURNING *
  `;
  const {
    rows: [booking],
  } = await db.query(sql, [id]);
  return booking;
}

export async function getBookingByUserAndClass(userId, classId) {
  const sql = `
    SELECT *
    FROM bookings
    WHERE user_id = $1 AND class_id = $2
  `;
  const {
    rows: [booking],
  } = await db.query(sql, [userId, classId]);
  return booking;
}
