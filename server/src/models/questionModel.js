const { pool } = require("../config/database");

async function findByExam(examId) {
  const result = await pool.query(
    `SELECT
       id,
       exam_id,
       question_text,
       option_a,
       option_b,
       option_c,
       option_d,
       correct_answer,
       created_at,
       updated_at
     FROM questions
     WHERE exam_id = $1
     ORDER BY created_at ASC`,
    [examId]
  );

  return result.rows;
}

async function findById(id) {
  const result = await pool.query(
    `SELECT *
     FROM questions
     WHERE id = $1`,
    [id]
  );

  return result.rows[0] || null;
}

async function createQuestion(data) {
  const result = await pool.query(
    `INSERT INTO questions
      (
        exam_id,
        question_text,
        option_a,
        option_b,
        option_c,
        option_d,
        correct_answer
      )
     VALUES ($1, $2, $3, $4, $5, $6, $7)
     RETURNING *`,
    [
      data.examId,
      data.questionText,
      data.optionA,
      data.optionB,
      data.optionC,
      data.optionD,
      data.correctAnswer,
    ]
  );

  return result.rows[0];
}

async function updateQuestion(id, data) {
  const result = await pool.query(
    `UPDATE questions
     SET
       question_text = $1,
       option_a = $2,
       option_b = $3,
       option_c = $4,
       option_d = $5,
       correct_answer = $6,
       updated_at = NOW()
     WHERE id = $7
     RETURNING *`,
    [
      data.questionText,
      data.optionA,
      data.optionB,
      data.optionC,
      data.optionD,
      data.correctAnswer,
      id,
    ]
  );

  return result.rows[0] || null;
}

async function deleteQuestion(id) {
  const result = await pool.query(
    `DELETE FROM questions
     WHERE id = $1
     RETURNING id`,
    [id]
  );

  return result.rows[0] || null;
}

module.exports = {
  findByExam,
  findById,
  createQuestion,
  updateQuestion,
  deleteQuestion,
};