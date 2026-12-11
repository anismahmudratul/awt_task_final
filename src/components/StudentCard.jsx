import React from 'react';

const StudentCard = ({ student, toggleFavorite, removeStudent }) => {
  return (
    <div className="student-card">

      <img src={student.avatar} alt={student.name} />

      <h3>{student.name}</h3>

      <p>ID: {student.id}</p>
      <p>Major: {student.major}</p>
      <p>GPA: {student.gpa}</p>

      <button onClick={() => toggleFavorite(student.id)}>
        {student.favorite ? "❤️ Favorite" : "🤍 Add Favorite"}
      </button>

      <button onClick={() => removeStudent(student.id)}>
        Remove
      </button>

    </div>
  );
};

export default StudentCard;