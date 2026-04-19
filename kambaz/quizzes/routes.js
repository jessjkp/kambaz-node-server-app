import * as dao from "./dao.js";
import * as questionDao from "../questions/dao.js";
import * as attemptDao from "../attempts/dao.js";

export default function QuizRoutes(app) {

  const createQuiz = async (req, res) => {
    const quiz = await dao.createQuiz(req.body);
    res.json(quiz);
  };

  const findQuizzesForCourse = async (req, res) => {
    const { courseId } = req.params;
    const quizzes = await dao.findQuizzesForCourse(courseId);
    res.json(quizzes);
  };

  const findQuizById = async (req, res) => {
    const { quizId } = req.params;
    const quiz = await dao.findQuizById(quizId);

    if (!quiz) {
      res.status(404).json({ message: "Quiz not found" });
      return;
    }

    res.json(quiz);
  };

  const updateQuiz = async (req, res) => {
    const { quizId } = req.params;
    await dao.updateQuiz(quizId, req.body);
    const updatedQuiz = await dao.findQuizById(quizId);
    res.json(updatedQuiz);
  };

  const deleteQuiz = async (req, res) => {
    const { quizId } = req.params;

    await questionDao.deleteQuestionsForQuiz(quizId);
    await attemptDao.deleteAttemptsForQuiz(quizId);
    const status = await dao.deleteQuiz(quizId);

    res.json(status);
  };

  const publishQuiz = async (req, res) => {
    const { quizId } = req.params;
    await dao.publishQuiz(quizId);
    const updatedQuiz = await dao.findQuizById(quizId);
    res.json(updatedQuiz);
  };

  const unpublishQuiz = async (req, res) => {
    const { quizId } = req.params;
    await dao.unpublishQuiz(quizId);
    const updatedQuiz = await dao.findQuizById(quizId);
    res.json(updatedQuiz);
  };

  app.post("/api/quizzes", createQuiz);
  app.get("/api/courses/:courseId/quizzes", findQuizzesForCourse);
  app.get("/api/quizzes/:quizId", findQuizById);
  app.put("/api/quizzes/:quizId", updateQuiz);
  app.delete("/api/quizzes/:quizId", deleteQuiz);
  app.put("/api/quizzes/:quizId/publish", publishQuiz);
  app.put("/api/quizzes/:quizId/unpublish", unpublishQuiz);
}