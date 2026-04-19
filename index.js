import "dotenv/config";
import express from "express";
import cors from "cors";
import session from "express-session";
import db from "./kambaz/database/index.js";
import UserRoutes from "./kambaz/users/routes.js";
import CourseRoutes from "./kambaz/courses/routes.js";
import Lab5 from "./lab5/index.js";
import ModulesRoutes from "./kambaz/modules/routes.js";
import AssignmentRoutes from "./kambaz/assignments/routes.js";
import mongoose from "mongoose";
import QuizAttemptRoutes from "./kambaz/attempts/routes.js";
import QuestionRoutes from "./kambaz/questions/routes.js";
import QuizRoutes from "./kambaz/quizzes/routes.js";
const CONNECTION_STRING = process.env.DATABASE_CONNECTION_STRING || "mongodb://127.0.0.1:27017/kambaz"
mongoose.connect(CONNECTION_STRING);
const app = express();

app.use(
  cors({
    credentials: true,
    origin: process.env.CLIENT_URL || "http://localhost:3000",
  })
);

app.use(
  session({
    secret: process.env.SESSION_SECRET || "kambaz",
    resave: false,
    saveUninitialized: false,
  })
);

app.use(express.json());

UserRoutes(app, db);
CourseRoutes(app, db);
ModulesRoutes(app, db);
AssignmentRoutes(app, db);
QuestionRoutes(app)
QuizAttemptRoutes(app)
QuizRoutes(app)
Lab5(app);

app.listen(process.env.PORT || 4000);