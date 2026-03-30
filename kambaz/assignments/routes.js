import AssignmentsDao from "./dao.js";
export default function AssignmentRoutes(app, db) {
    const dao = AssignmentsDao(db);

    const createAssignment = (req, res) => {
        const { courseId } = req.params;
        const assignment = {... req.body, course: courseId};
        const newAssignment = dao.createAssignment(assignment);
        res.json(newAssignment);
    };
    app.post("/api/courses/:courseId/assignments", createAssignment);

    const deleteAssignment = (req, res) => {
        const { assignmentId } = req.params;
        const status = dao.deleteAssignment(assignmentId);
        res.json(status);
    };
    app.delete("/api/assignments/:assignmentId", deleteAssignment);

    const updateAssignment = (req, res) => {
        const { assignmentId } = req.params;
        const assignmentUpdates = req.body;
        const status = dao.updateAssignment(assignmentId, assignmentUpdates);
        if (!status) {
            res.sendStatus(404);
            return;
        }
        res.json(status);
    };
    app.put("/api/assignments/:assignmentId", updateAssignment);

    const findAssignmentById = (req, res) => {
        const { assignmentId } = req.params;
        const assignment = dao.findAssignmentById(assignmentId);
        res.json(assignment);
    };
    app.get("/api/assignments/:assignmentId", findAssignmentById);

    const findAssignmentsForCourse = (req, res) => {
        const { courseId } = req.params;
        const assignments = dao.findAssignmentsForCourse(courseId);
        res.json(assignments);
    };
    app.get("/api/courses/:courseId/assignments", findAssignmentsForCourse);

}