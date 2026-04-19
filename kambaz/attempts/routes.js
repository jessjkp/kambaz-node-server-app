import * as dao from "./dao.js";
import * as quizDao from "../quizzes/dao.js";
import * as questionDao from "../questions/dao.js";

function normalizeString(value) {
  return String(value || "").trim().toLowerCase();
}

function gradeQuestion(question, submittedAnswer) {
  if (!question) return 0;

  switch (question.type) {
    case "MULTIPLE_CHOICE":
      return submittedAnswer === question.correctAnswer ? question.points : 0;

    case "TRUE_FALSE":
      return submittedAnswer === question.correctAnswer ? question.points : 0;

    case "FILL_IN_BLANK": {
      const acceptableAnswers = (question.possibleAnswers || []).map(normalizeString);
      const studentAnswer = normalizeString(submittedAnswer);
      return acceptableAnswers.includes(studentAnswer) ? question.points : 0;
    }

    default:
      return 0;
  }
}

export default function QuizAttemptRoutes(app) {

  const submitQuizAttempt = async (req, res) => {
    const { quizId } = req.params;
    const { student, answers } = req.body;

    const quiz = await quizDao.findQuizById(quizId);
    if (!quiz) {
      res.status(404).json({ message: "Quiz not found" });
      return;
    }

    const previousAttempts = await dao.findAttemptsForStudentInQuiz(student, quizId);
    const attemptCount = previousAttempts.length;

    const maxAttempts = quiz.multipleAttempts ? quiz.howManyAttempts : 1;
    if (attemptCount >= maxAttempts) {
      res.status(400).json({ message: "No attempts remaining" });
      return;
    }

    const questions = await questionDao.findQuestionsForQuiz(quizId);

    let score = 0;
    for (const question of questions) {
      const submittedAnswer = answers?.[question._id];
      score += gradeQuestion(question, submittedAnswer);
    }

    const attemptNumber = attemptCount + 1;

    const attempt = await dao.createQuizAttempt({
      quiz: quizId,
      student,
      answers: answers || {},
      score,
      submittedAt: new Date(),
      attemptNumber,
    });

    res.json(attempt);
  };

  const findAttemptsForQuiz = async (req, res) => {
    const { quizId } = req.params;
    const attempts = await dao.findAttemptsForQuiz(quizId);
    res.json(attempts);
  };

  const findAttemptsForStudent = async (req, res) => {
    const { studentId } = req.params;
    const attempts = await dao.findAttemptsForStudent(studentId);
    res.json(attempts);
  };

  const findAttemptsForStudentInQuiz = async (req, res) => {
    const { quizId, studentId } = req.params;
    const attempts = await dao.findAttemptsForStudentInQuiz(studentId, quizId);
    res.json(attempts);
  };

  const findLatestAttemptForStudentInQuiz = async (req, res) => {
    const { quizId, studentId } = req.params;
    const attempt = await dao.findLatestAttemptForStudentInQuiz(studentId, quizId);
    res.json(attempt);
  };

  const findAttemptById = async (req, res) => {
    const { attemptId } = req.params;
    const attempt = await dao.findAttemptById(attemptId);

    if (!attempt) {
      res.status(404).json({ message: "Attempt not found" });
      return;
    }

    res.json(attempt);
  };

  app.post("/api/quizzes/:quizId/attempts", submitQuizAttempt);
  app.get("/api/quizzes/:quizId/attempts", findAttemptsForQuiz);
  app.get("/api/students/:studentId/attempts", findAttemptsForStudent);
  app.get("/api/quizzes/:quizId/students/:studentId/attempts", findAttemptsForStudentInQuiz);
  app.get("/api/quizzes/:quizId/students/:studentId/attempt", findLatestAttemptForStudentInQuiz);
  app.get("/api/attempts/:attemptId", findAttemptById);
}