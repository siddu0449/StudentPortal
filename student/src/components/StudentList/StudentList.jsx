import React, { useState} from "react";

const mockUsers = [
  { id: 1, name: "Alice", email: "alice@example.com", role: "student", blocked: false },
  { id: 2, name: "Bob", email: "bob@example.com", role: "student", blocked: true },
  { id: 3, name: "Charlie", email: "charlie@example.com", role: "teacher", blocked: false },
  { id: 4, name: "David", email: "david@example.com", role: "student", blocked: false },
];

const mockFeedbacks = [
  { id: 1, course: "Math", rating: 5, student: "Alice" },
  { id: 2, course: "Physics", rating: 4, student: "Bob" },
  { id: 3, course: "Chemistry", rating: 3, student: "Alice" },
  { id: 4, course: "Math", rating: 4, student: "David" },
];

const StudentList = () => {
  const [users, setUsers] = useState(mockUsers.filter(u => u.role === "student"));
  const [feedbacks] = useState(mockFeedbacks);

  // Count total feedbacks
  const totalFeedbackCount = feedbacks.length;

  // Count registered students
  const totalStudents = users.length;

  // Calculate average ratings per course
  const feedbackTrends = feedbacks.reduce((acc, fb) => {
    if (!acc[fb.course]) {
      acc[fb.course] = { totalRating: 0, count: 0 };
    }
    acc[fb.course].totalRating += fb.rating;
    acc[fb.course].count += 1;
    return acc;
  }, {});

  const avgRatingsPerCourse = Object.entries(feedbackTrends).map(([course, data]) => ({
    course,
    avgRating: (data.totalRating / data.count).toFixed(2),
  }));

  // Block/unblock user toggle
  const toggleBlock = (id) => {
    setUsers((prevUsers) =>
      prevUsers.map((user) =>
        user.id === id ? { ...user, blocked: !user.blocked } : user
      )
    );
  };

  // Delete user
  const deleteUser = (id) => {
    setUsers((prevUsers) => prevUsers.filter((user) => user.id !== id));
  };

  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold mb-6">Student List</h1>

      <div className="mb-6 grid grid-cols-2 gap-6 max-w-md">
        <div className="p-4 bg-green-100 rounded shadow-sm">
          <h2 className="text-xl font-semibold text-green-700">Total Feedback</h2>
          <p className="text-3xl font-bold">{totalFeedbackCount}</p>
        </div>
        <div className="p-4 bg-blue-100 rounded shadow-sm">
          <h2 className="text-xl font-semibold text-blue-700">Registered Students</h2>
          <p className="text-3xl font-bold">{totalStudents}</p>
        </div>
      </div>

      <h2 className="text-2xl font-semibold mb-4">Manage Students</h2>
      <table className="w-full border-collapse border border-gray-300 mb-8">
        <thead>
          <tr>
            <th className="border border-gray-300 px-4 py-2">Name</th>
            <th className="border border-gray-300 px-4 py-2">Email</th>
            <th className="border border-gray-300 px-4 py-2">Status</th>
            <th className="border border-gray-300 px-4 py-2">Actions</th>
          </tr>
        </thead>
        <tbody>
          {users.map((user) => (
            <tr key={user.id} className={user.blocked ? "bg-red-50" : ""}>
              <td className="border border-gray-300 px-4 py-2">{user.name}</td>
              <td className="border border-gray-300 px-4 py-2">{user.email}</td>
              <td className="border border-gray-300 px-4 py-2">
                {user.blocked ? (
                  <span className="text-red-600 font-semibold">Blocked</span>
                ) : (
                  <span className="text-green-600 font-semibold">Active</span>
                )}
              </td>
              <td className="border border-gray-300 px-4 py-2 space-x-2">
                <button
                  onClick={() => toggleBlock(user.id)}
                  className={`px-3 py-1 rounded text-white ${
                    user.blocked ? "bg-green-600 hover:bg-green-700" : "bg-red-600 hover:bg-red-700"
                  } transition`}
                >
                  {user.blocked ? "Unblock" : "Block"}
                </button>
                <button
                  onClick={() => deleteUser(user.id)}
                  className="px-3 py-1 rounded bg-gray-600 text-white hover:bg-gray-700 transition"
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
          {users.length === 0 && (
            <tr>
              <td colSpan="4" className="text-center py-4">
                No students found.
              </td>
            </tr>
          )}
        </tbody>
      </table>

      <h2 className="text-2xl font-semibold mb-4">Feedback Trends (Avg Rating per Course)</h2>
      <table className="w-full border-collapse border border-gray-300 max-w-md">
        <thead>
          <tr>
            <th className="border border-gray-300 px-4 py-2">Course</th>
            <th className="border border-gray-300 px-4 py-2">Average Rating</th>
          </tr>
        </thead>
        <tbody>
          {avgRatingsPerCourse.map(({ course, avgRating }) => (
            <tr key={course}>
              <td className="border border-gray-300 px-4 py-2">{course}</td>
              <td className="border border-gray-300 px-4 py-2">{avgRating}</td>
            </tr>
          ))}
          {avgRatingsPerCourse.length === 0 && (
            <tr>
              <td colSpan="2" className="text-center py-4">
                No feedback data available.
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
};

export default StudentList;
