import React, { useState, useEffect } from 'react';

const courses = [
  { id: '1', name: 'Math 101' },
  { id: '2', name: 'Physics 201' },
  { id: '3', name: 'Chemistry 301' },
];

const FeedbackForm = ({ onSubmit, editing }) => {
  const [courseId, setCourseId] = useState('');
  const [rating, setRating] = useState('5');
  const [message, setMessage] = useState('');

  useEffect(() => {
    if (editing) {
      setCourseId(editing.courseId);
      setRating(editing.rating);
      setMessage(editing.message);
    } else {
      setCourseId('');
      setRating('5');
      setMessage('');
    }
  }, [editing]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!courseId) {
      alert('Please select a course');
      return;
    }
    if (rating < 1 || rating > 5) {
      alert('Rating must be between 1 and 5');
      return;
    }
    onSubmit({ courseId, rating, message });
    setCourseId('');
    setRating('5');
    setMessage('');
  };

  return (
    <form onSubmit={handleSubmit} className="mb-8 p-4 border rounded shadow-sm bg-white">
      <h3 className="text-xl font-semibold mb-4">{editing ? 'Edit Feedback' : 'Submit Feedback'}</h3>

      <div className="mb-4">
        <label htmlFor="course" className="block font-medium mb-1">Course</label>
        <select
          id="course"
          value={courseId}
          onChange={(e) => setCourseId(e.target.value)}
          className="w-full border px-3 py-2 rounded"
          required
        >
          <option value="">Select a course</option>
          {courses.map(course => (
            <option key={course.id} value={course.id}>{course.name}</option>
          ))}
        </select>
      </div>

      <div className="mb-4">
        <label htmlFor="rating" className="block font-medium mb-1">Rating (1-5)</label>
        <input
          id="rating"
          type="number"
          min="1"
          max="5"
          value={rating}
          onChange={(e) => setRating(e.target.value)}
          className="w-full border px-3 py-2 rounded"
          required
        />
      </div>

      <div className="mb-4">
        <label htmlFor="message" className="block font-medium mb-1">Message</label>
        <textarea
          id="message"
          rows="3"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Write your feedback here..."
          className="w-full border px-3 py-2 rounded"
        />
      </div>

      <button
        type="submit"
        className="bg-blue-600 text-white px-5 py-2 rounded hover:bg-blue-700 transition"
      >
        {editing ? 'Update Feedback' : 'Submit Feedback'}
      </button>
    </form>
  );
};

export default FeedbackForm;
