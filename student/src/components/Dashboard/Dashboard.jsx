import React, { useState } from 'react';
import FeedbackForm from '../FeedbackForm/FeedbackForm';
import FeedbackList from '../FeedbackList/FeedbackList';

const Dashboard = () => {
  const [feedbacks, setFeedbacks] = useState([
    {
      id: 1,
      courseId: '1',
      rating: '5',
      message: 'Loved the course! Clear explanations and good examples.',
      date: '2025-09-01 10:00 AM',
    },
    {
      id: 2,
      courseId: '2',
      rating: '4',
      message: 'Challenging, but I learned a lot.',
      date: '2025-09-02 2:30 PM',
    },
  ]);

  const [editing, setEditing] = useState(null);

  const handleSubmit = (feedback) => {
    if (editing) {
      setFeedbacks(prev =>
        prev.map(f => (f.id === editing.id ? { ...feedback, id: editing.id, date: editing.date } : f))
      );
      setEditing(null);
    } else {
      setFeedbacks(prev => [
        {
          ...feedback,
          id: Date.now(),
          date: new Date().toLocaleString(),
        },
        ...prev,
      ]);
    }
  };

  const handleDelete = (id) => {
    setFeedbacks(prev => prev.filter(f => f.id !== id));
  };

  const handleEdit = (fb) => {
    setEditing(fb);
  };

  return (
    <div className="max-w-3xl mx-auto py-10 px-4">
      <FeedbackForm onSubmit={handleSubmit} editing={editing} />
      <FeedbackList feedbacks={feedbacks} onDelete={handleDelete} onEdit={handleEdit} />
    </div>
  );
};

export default Dashboard;
