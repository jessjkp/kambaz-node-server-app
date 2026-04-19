import mongoose from "mongoose";

const quizAttemptSchema = new mongoose.Schema(
  {
    _id: String,

    quiz: { type: String, required: true },
    student: { type: String, required: true },

    answers: { type: Object, default: {} },

    score: { type: Number, default: 0 },
    submittedAt: { type: Date, default: Date.now },

    attemptNumber: { type: Number, required: true },
  },
  { collection: "quizAttempts" }
);

export default quizAttemptSchema;