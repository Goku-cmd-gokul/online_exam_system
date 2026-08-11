const { pool } = require("../config/database");

async function findAll() {
  const result = await pool.query(`
    SELECT
      e.id,
      e.title,
      e.description,
      e.duration_minutes,
      e.status,
      e.created_by,
      e.created_at,
      e.updated_at,
      COUNT(q.id)::int AS question_count
    FROM exams e
    LEFT JOIN questions q ON q.exam_id = e.id
    GROUP BY e.id
    ORDER BY e.created_at DESC
  `);

  return result.rows;
}

async function findById(id) {
  const result = await pool.query(
    `SELECT
       id,
       title,
       description,
       duration_minutes,
       status,
       created_by,
       created_at,
       updated_at
     FROM exams
     WHERE id = $1`,
    [id]
  );

  return result.rows[0] || null;
}

async function createExam({
  title,
  description,
  durationMinutes,
  status,
  createdBy,
}) {
  const result = await pool.query(
    `INSERT INTO exams
      (title, description, duration_minutes, status, created_by)
     VALUES ($1, $2, $3, $4, $5)
     RETURNING *`,
    [
      title,
      description || null,
      durationMinutes,
      status || "DRAFT",
      createdBy,
    ]
  );

  return result.rows[0];
}

async function updateExam(
  id,
  { title, description, durationMinutes, status }
) {
  const result = await pool.query(
    `UPDATE exams
     SET title = $1,
         description = $2,
         duration_minutes = $3,
         status = $4,
         updated_at = NOW()
     WHERE id = $5
     RETURNING *`,
    [
      title,
      description || null,
      durationMinutes,
      status,
      id,
    ]
  );

  return result.rows[0] || null;
}

async function deleteExam(id) {
  const result = await pool.query(
    `DELETE FROM exams
     WHERE id = $1
     RETURNING id`,
    [id]
  );

  return result.rows[0] || null;
}

module.exports = {
  findAll,
  findById,
  createExam,
  updateExam,
  deleteExam,
};