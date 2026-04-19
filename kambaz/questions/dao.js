import model from "./model.js";
import { v4 as uuidv4 } from "uuid";

export const createQuestion = (question) => {
  const newQuestion = { ...question, _id: uuidv4() };
  return model.create(newQuestion);
};

export const findQuestionsForQuiz = (quizId) =>
  model.find({ quiz: quizId });

export const findQuestionById = (questionId) =>
  model.findById(questionId);

export const updateQuestion = (questionId, questionUpdates) =>
  model.updateOne({ _id: questionId }, { $set: questionUpdates });

export const deleteQuestion = (questionId) =>
  model.findByIdAndDelete(questionId);

export const deleteQuestionsForQuiz = (quizId) =>
  model.deleteMany({ quiz: quizId });