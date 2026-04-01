import model from "./model.js";
import { v4 as uuidv4 } from "uuid";

export default function AssignmentsDao() {

  function createAssignment(assignment) {
    const newAssignment = { ...assignment, _id: uuidv4() };
    return model.create(newAssignment);
  }

  function deleteAssignment(assignmentId) {
    return model.deleteOne({ _id: assignmentId });
  }

  function updateAssignment(assignmentId, assignmentUpdates) {
    return model.updateOne(
      { _id: assignmentId },
      { $set: assignmentUpdates }
    );
  }

  function findAssignmentById(assignmentId) {
    return model.findById(assignmentId);
  }

  function findAssignmentsForCourse(courseId) {
    return model.find({ course: courseId });
  }

  return {
    createAssignment,
    deleteAssignment,
    updateAssignment,
    findAssignmentById,
    findAssignmentsForCourse,
  };
}