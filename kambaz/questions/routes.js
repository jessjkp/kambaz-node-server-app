import * as dao from "./dao.js";

export default function QuestionRoutes(app) {

  const createQuestion = async (req, res) => {
    const question = await dao.createQuestion(req.body);
    res.json(question);
  };

  const findQuestionsForQuiz = async (req, res) => {
    const { quizId } = req.params;
    const questions = await dao.findQuestionsForQuiz(quizId);
    res.json(questions);
  };

  const findQuestionById = async (req, res) => {
    const { questionId } = req.params;
    const question = await dao.findQuestionById(questionId);

    if (!question) {
      res.status(404).json({ message: "Question not found" });
      return;
    }

    res.json(question);
  };

  const updateQuestion = async (req, res) => {
    const { questionId } = req.params;
    await dao.updateQuestion(questionId, req.body);
    const updatedQuestion = await dao.findQuestionById(questionId);
    res.json(updatedQuestion);
  };

  const deleteQuestion = async (req, res) => {
    const { questionId } = req.params;
    const status = await dao.deleteQuestion(questionId);
    res.json(status);
  };

  app.post("/api/questions", createQuestion);
  app.get("/api/quizzes/:quizId/questions", findQuestionsForQuiz);
  app.get("/api/questions/:questionId", findQuestionById);
  app.put("/api/questions/:questionId", updateQuestion);
  app.delete("/api/questions/:questionId", deleteQuestion);
}