import * as dao from "./dao.js";

export default function EnrollmentRoutes(app, db) {
  const enrollmentsDao = dao.default(db);

  app.get("/api/courses/:courseId/users", async (req, res) => {
    const { courseId } = req.params;
    const users = await enrollmentsDao.findUsersForCourse(courseId);
    res.json(users);
  });

  app.post("/api/courses/:courseId/enroll/:userId", async (req, res) => {
    const { courseId, userId } = req.params;
    const enrollment = await enrollmentsDao.enrollUserInCourse(userId, courseId);
    res.json(enrollment);
  });

  app.delete("/api/courses/:courseId/unenroll/:userId", async (req, res) => {
    const { courseId, userId } = req.params;
    const status = await enrollmentsDao.unenrollUserFromCourse(userId, courseId);
    res.json(status);
  });
} 