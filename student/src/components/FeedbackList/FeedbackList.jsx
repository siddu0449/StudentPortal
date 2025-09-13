import React, { useState } from 'react';

const courses = {
  '1': 'Math 101',
  '2': 'Physics 201',
  '3': 'Chemistry 301',
};

const FeedbackList = ({ feedbacks, onEdit, onDelete }) => {
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 5;

  const totalPages = Math.ceil(feedbacks.length / itemsPerPage);

  const currentFeedbacks = feedbacks.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  return (
    <div>
      <h3 className="text-xl font-semibold mb-4">Your Feedback</h3>
      {feedbacks.length === 0 && <p>No feedback submitted yet.</p>}

      <ul className="space-y-4">
        {currentFeedbacks.map((fb) => (
          <li
            key={fb.id}
            className="border rounded p-4 bg-white shadow-sm"
          >
            <div className="flex justify-between items-center mb-2">
              <div className="font-semibold">{courses[fb.courseId] || 'Unknown Course'}</div>
              <div>Rating: {fb.rating}</div>
            </div>
            <div className="mb-2">{fb.message || <i>No message</i>}</div>
            <div className="text-sm text-gray-500 mb-2">{fb.date}</div>
            <div>
              <button
                onClick={() => onEdit(fb)}
                className="mr-3 text-blue-600 hover:underline"
              >
                Edit
              </button>
              <button
                onClick={() => {
                  if (window.confirm('Are you sure you want to delete this feedback?')) {
                    onDelete(fb.id);
                  }
                }}
                className="text-red-600 hover:underline"
              >
                Delete
              </button>
            </div>
          </li>
        ))}
      </ul>

      {/* Pagination Controls */}
      {totalPages > 1 && (
        <div className="flex justify-center mt-6 space-x-4">
          <button
            onClick={() => setCurrentPage(p => Math.max(p - 1, 1))}
            disabled={currentPage === 1}
            className="px-3 py-1 border rounded disabled:opacity-50"
          >
            Prev
          </button>
          <span className="px-3 py-1">{currentPage} / {totalPages}</span>
          <button
            onClick={() => setCurrentPage(p => Math.min(p + 1, totalPages))}
            disabled={currentPage === totalPages}
            className="px-3 py-1 border rounded disabled:opacity-50"
          >
            Next
          </button>
        </div>
      )}
    </div>
  );
};

export default FeedbackList;
