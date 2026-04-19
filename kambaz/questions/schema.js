import mongoose from "mongoose";

const questionSchema = new mongoose.Schema(
  {
    _id: String,
    quiz: { type: String, required: true },

    title: { type: String, required: true, default: "New Question" },

    type: {
      type: String,
      enum: ["MULTIPLE_CHOICE", "TRUE_FALSE", "FILL_IN_BLANK"],
      default: "MULTIPLE_CHOICE",
    },

    points: { type: Number, default: 0 },
    question: { type: String, default: "" },

    choices: { type: [String], default: [] },

    correctAnswer: { type: mongoose.Schema.Types.Mixed, default: null },

    possibleAnswers: { type: [String], default: [] },
  },
  { collection: "questions" }
);

export default questionSchema;