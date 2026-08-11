const { pool } = require("../config/database");

async function getPublishedExams() {
  const result = await pool.query(`
    SELECT
      e.id,
      e.title,
      e.description,
      e.duration_minutes,
      e.status,
      COUNT(q.id)::int AS question_count
    FROM exams e
    LEFT JOIN questions q ON q.exam_id = e.id
    WHERE e.status = 'PUBLISHED'
    GROUP BY e.id
    ORDER BY e.created_at DESC
  `);

  return result.rows;
}

async function findExam(examId) {
  const result = await pool.query(
    `SELECT
       id,
       title,
       description,
       duration_minutes,
       status
     FROM exams
     WHERE id = $1`,
    [examId]
  );

  return result.rows[0] || null;
}

async function findAttempt(attemptId) {
  const result = await pool.query(
    `SELECT
       ea.id,
       ea.exam_id,
       ea.student_id,
       ea.status,
       ea.score,
       ea.total_questions,
       ea.started_at,
       ea.submitted_at,
       e.title,
       e.duration_minutes
     FROM exam_attempts ea
     JOIN exams e ON e.id = ea.exam_id
     WHERE ea.id = $1`,
    [attemptId]
  );

  return result.rows[0] || null;
}

async function findExistingAttempt(examId, studentId) {
  const result = await pool.query(
    `SELECT *
     FROM exam_attempts
     WHERE exam_id = $1
       AND student_id = $2`,
    [examId, studentId]
  );

  return result.rows[0] || null;
}

async function createAttempt(examId, studentId, totalQuestions) {
  const result = await pool.query(
    `INSERT INTO exam_attempts
      (exam_id, student_id, total_questions)
     VALUES ($1, $2, $3)
     RETURNING *`,
    [examId, studentId, totalQuestions]
  );

  return result.rows[0];
}

async function getQuestionsForAttempt(examId) {
  const result = await pool.query(
    `SELECT
       id,
       exam_id,
       question_text,
       option_a,
       option_b,
       option_c,
       option_d
     FROM questions
     WHERE exam_id = $1
     ORDER BY created_at ASC`,
    [examId]
  );

  return result.rows;
}

async function getAnswers(attemptId) {
  const result = await pool.query(
    `SELECT
       question_id,
       selected_option
     FROM attempt_answers
     WHERE attempt_id = $1`,
    [attemptId]
  );

  return result.rows;
}

async function saveAnswer(
  attemptId,
  questionId,
  selectedOption
) {
  const result = await pool.query(
    `INSERT INTO attempt_answers
      (attempt_id, question_id, selected_option)
     VALUES ($1, $2, $3)
     ON CONFLICT (attempt_id, question_id)
     DO UPDATE SET
       selected_option = EXCLUDED.selected_option,
       updated_at = NOW()
     RETURNING *`,
    [attemptId, questionId, selectedOption]
  );

  return result.rows[0];
}

async function submitAttempt(attemptId) {
  const result = await pool.query(
    `WITH calculated AS (
       SELECT
         ea.id,
         COUNT(q.id)::int AS total_questions,
         COUNT(
           CASE
             WHEN aa.selected_option = q.correct_answer
             THEN 1
           END
         )::int AS score
       FROM exam_attempts ea
       LEFT JOIN questions q
         ON q.exam_id = ea.exam_id
       LEFT JOIN attempt_answers aa
         ON aa.attempt_id = ea.id
        AND aa.question_id = q.id
       WHERE ea.id = $1
       GROUP BY ea.id
     )
     UPDATE exam_attempts ea
     SET
       status = 'SUBMITTED',
       score = calculated.score,
       total_questions = calculated.total_questions,
       submitted_at = NOW()
     FROM calculated
     WHERE ea.id = calculated.id
     RETURNING ea.*`,
    [attemptId]
  );

  return result.rows[0] || null;
}

module.exports = {
  getPublishedExams,
  findExam,
  findAttempt,
  findExistingAttempt,
  createAttempt,
  getQuestionsForAttempt,
  getAnswers,
  saveAnswer,
  submitAttempt,
};