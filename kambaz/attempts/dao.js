import model from "./model.js";
import { v4 as uuidv4 } from "uuid";

export const createQuizAttempt = (attempt) => {
  const newAttempt = { ...attempt, _id: uuidv4() };
  return model.create(newAttempt);
};

export const findAttemptsForQuiz = (quizId) =>
  model.find({ quiz: quizId });

export const findAttemptsForStudent = (studentId) =>
  model.find({ student: studentId });

export const findAttemptsForStudentInQuiz = (studentId, quizId) =>
  model.find({ student: studentId, quiz: quizId }).sort({ attemptNumber: -1 });

export const findLatestAttemptForStudentInQuiz = (studentId, quizId) =>
  model.findOne({ student: studentId, quiz: quizId }).sort({ attemptNumber: -1 });

export const findAttemptById = (attemptId) =>
  model.findById(attemptId);

export const deleteAttemptsForQuiz = (quizId) =>
  model.deleteMany({ quiz: quizId });

export const getNextAttemptNumber = async (studentId, quizId) => {
  const latestAttempt = await model
    .findOne({ student: studentId, quiz: quizId })
    .sort({ attemptNumber: -1 });
  return latestAttempt ? latestAttempt.attemptNumber + 1 : 1;
};