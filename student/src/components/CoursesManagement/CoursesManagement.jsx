import React, { useState } from "react";

const CoursesManagement = () => {
  const [courses, setCourses] = useState([
    { id: 1, name: "Math" },
    { id: 2, name: "Physics" },
  ]);

  const [newCourseName, setNewCourseName] = useState("");
  const [editCourseId, setEditCourseId] = useState(null);
  const [editCourseName, setEditCourseName] = useState("");

  // Add course
  const addCourse = () => {
    if (newCourseName.trim() === "") return;
    const newCourse = {
      id: courses.length ? courses[courses.length - 1].id + 1 : 1,
      name: newCourseName.trim(),
    };
    setCourses([...courses, newCourse]);
    setNewCourseName("");
  };

  // Start editing course
  const startEdit = (course) => {
    setEditCourseId(course.id);
    setEditCourseName(course.name);
  };

  // Save edited course
  const saveEdit = () => {
    if (editCourseName.trim() === "") return;
    setCourses(
      courses.map((course) =>
        course.id === editCourseId ? { ...course, name: editCourseName.trim() } : course
      )
    );
    setEditCourseId(null);
    setEditCourseName("");
  };

  // Cancel editing
  const cancelEdit = () => {
    setEditCourseId(null);
    setEditCourseName("");
  };

  // Delete course
  const deleteCourse = (id) => {
    setCourses(courses.filter((course) => course.id !== id));
  };

  return (
    <div className="p-6 max-w-3xl mx-auto">
      <h1 className="text-2xl font-bold mb-4">Courses Management (Admin Only)</h1>

      {/* Add Course */}
      <div className="flex mb-6 gap-3">
        <input
          type="text"
          placeholder="New course name"
          value={newCourseName}
          onChange={(e) => setNewCourseName(e.target.value)}
          className="flex-grow border px-3 py-2 rounded"
        />
        <button
          onClick={addCourse}
          className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700"
        >
          Add Course
        </button>
      </div>

      {/* Courses List */}
      <table className="w-full border-collapse border border-gray-300">
        <thead>
          <tr>
            <th className="border border-gray-300 px-4 py-2">ID</th>
            <th className="border border-gray-300 px-4 py-2">Course Name</th>
            <th className="border border-gray-300 px-4 py-2">Actions</th>
          </tr>
        </thead>
        <tbody>
          {courses.length === 0 ? (
            <tr>
              <td colSpan="3" className="text-center py-4">
                No courses added yet.
              </td>
            </tr>
          ) : (
            courses.map((course) => (
              <tr key={course.id}>
                <td className="border border-gray-300 px-4 py-2">{course.id}</td>
                <td className="border border-gray-300 px-4 py-2">
                  {editCourseId === course.id ? (
                    <input
                      type="text"
                      value={editCourseName}
                      onChange={(e) => setEditCourseName(e.target.value)}
                      className="w-full border px-2 py-1 rounded"
                    />
                  ) : (
                    course.name
                  )}
                </td>
                <td className="border border-gray-300 px-4 py-2 space-x-2">
                  {editCourseId === course.id ? (
                    <>
                      <button
                        onClick={saveEdit}
                        className="bg-blue-600 text-white px-3 py-1 rounded hover:bg-blue-700"
                      >
                        Save
                      </button>
                      <button
                        onClick={cancelEdit}
                        className="bg-gray-400 text-white px-3 py-1 rounded hover:bg-gray-500"
                      >
                        Cancel
                      </button>
                    </>
                  ) : (
                    <>
                      <button
                        onClick={() => startEdit(course)}
                        className="bg-yellow-500 text-white px-3 py-1 rounded hover:bg-yellow-600"
                      >
                        Edit
                      </button>
                      <button
                        onClick={() => deleteCourse(course.id)}
                        className="bg-red-600 text-white px-3 py-1 rounded hover:bg-red-700"
                      >
                        Delete
                      </button>
                    </>
                  )}
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
};

export default CoursesManagement;
