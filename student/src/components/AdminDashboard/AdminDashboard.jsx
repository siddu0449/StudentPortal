import React, { useState, useEffect } from "react";

const mockFeedbacks = [
  { id: 1, course: "Math", rating: 5, student: "Alice", feedback: "Great!" },
  { id: 2, course: "Physics", rating: 4, student: "Bob", feedback: "Good course." },
  { id: 3, course: "Chemistry", rating: 3, student: "Charlie", feedback: "Okay." },
  // ...more feedbacks
];

const AdminDashboard = () => {
  const [feedbacks, setFeedbacks] = useState(mockFeedbacks);
  const [filters, setFilters] = useState({ course: "", rating: "", student: "" });
  const [filteredFeedbacks, setFilteredFeedbacks] = useState(mockFeedbacks);

  // Handle filter input changes
  const handleFilterChange = (e) => {
    const { name, value } = e.target;
    setFilters((prev) => ({ ...prev, [name]: value }));
  };

  // Filter feedbacks when filters change
  useEffect(() => {
    let filtered = feedbacks;

    if (filters.course)
      filtered = filtered.filter(fb => fb.course.toLowerCase().includes(filters.course.toLowerCase()));

    if (filters.rating)
      filtered = filtered.filter(fb => String(fb.rating) === filters.rating);

    if (filters.student)
      filtered = filtered.filter(fb => fb.student.toLowerCase().includes(filters.student.toLowerCase()));

    setFilteredFeedbacks(filtered);
  }, [filters, feedbacks]);

  // Export CSV function
  const exportToCSV = () => {
    const headers = ["ID", "Course", "Rating", "Student", "Feedback"];
    const rows = filteredFeedbacks.map(fb => [fb.id, fb.course, fb.rating, fb.student, fb.feedback]);

    let csvContent = "data:text/csv;charset=utf-8," 
      + [headers, ...rows].map(e => e.join(",")).join("\n");

    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.href = encodedUri;
    link.download = "feedbacks.csv";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Admin Feedback Dashboard</h1>

      {/* Filters */}
      <div className="flex gap-4 mb-6">
        <input
          type="text"
          name="course"
          placeholder="Filter by course"
          value={filters.course}
          onChange={handleFilterChange}
          className="border px-3 py-2 rounded"
        />
        <select
          name="rating"
          value={filters.rating}
          onChange={handleFilterChange}
          className="border px-3 py-2 rounded"
        >
          <option value="">All Ratings</option>
          {[1, 2, 3, 4, 5].map((rate) => (
            <option key={rate} value={rate}>{rate}</option>
          ))}
        </select>
        <input
          type="text"
          name="student"
          placeholder="Filter by student"
          value={filters.student}
          onChange={handleFilterChange}
          className="border px-3 py-2 rounded"
        />
        <button
          onClick={exportToCSV}
          className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
        >
          Export CSV
        </button>
      </div>

      {/* Feedback Table */}
      <table className="w-full border-collapse border border-gray-300">
        <thead>
          <tr>
            <th className="border border-gray-300 px-4 py-2">ID</th>
            <th className="border border-gray-300 px-4 py-2">Course</th>
            <th className="border border-gray-300 px-4 py-2">Rating</th>
            <th className="border border-gray-300 px-4 py-2">Student</th>
            <th className="border border-gray-300 px-4 py-2">Feedback</th>
          </tr>
        </thead>
        <tbody>
          {filteredFeedbacks.length ? (
            filteredFeedbacks.map(fb => (
              <tr key={fb.id}>
                <td className="border border-gray-300 px-4 py-2">{fb.id}</td>
                <td className="border border-gray-300 px-4 py-2">{fb.course}</td>
                <td className="border border-gray-300 px-4 py-2">{fb.rating}</td>
                <td className="border border-gray-300 px-4 py-2">{fb.student}</td>
                <td className="border border-gray-300 px-4 py-2">{fb.feedback}</td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="5" className="text-center py-4">No feedback found</td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
};

export default AdminDashboard;
