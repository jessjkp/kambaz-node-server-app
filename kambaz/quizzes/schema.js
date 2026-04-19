import mongoose from "mongoose";

const quizSchema = new mongoose.Schema(
  {
    _id: String,
    course: { type: String, required: true },

    title: { type: String, required: true, default: "New Quiz" },
    description: { type: String, default: "" },

    published: { type: Boolean, default: false },

    quizType: {
      type: String,
      enum: ["GRADED_QUIZ", "PRACTICE_QUIZ", "GRADED_SURVEY", "UNGRADED_SURVEY"],
      default: "GRADED_QUIZ",
    },

    assignmentGroup: {
      type: String,
      enum: ["QUIZZES", "EXAMS", "ASSIGNMENTS", "PROJECT"],
      default: "QUIZZES",
    },

    shuffleAnswers: { type: Boolean, default: true },
    timeLimit: { type: Number, default: 20 },

    multipleAttempts: { type: Boolean, default: false },
    howManyAttempts: { type: Number, default: 1 },

    showCorrectAnswers: { type: String, default: "" },
    accessCode: { type: String, default: "" },

    oneQuestionAtATime: { type: Boolean, default: true },
    webcamRequired: { type: Boolean, default: false },
    lockQuestionsAfterAnswering: { type: Boolean, default: false },

    dueDate: Date,
    availableDate: Date,
    untilDate: Date,
  },
  { collection: "quizzes" }
);

export default quizSchema;