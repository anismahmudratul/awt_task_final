import React, { useContext } from 'react';

import { StudentContext } from '../context/StudentContext';

const StudentCard = ({ student }) => {

  const { toggleFavorite, removeStudent } =
    useContext(StudentContext);

  return (

    <div className="student-card">

      <h3>{student.name}</h3>

      <p>ID: {student.id}</p>

      <p>Major: {student.major}</p>

      <p>GPA: {student.gpa}</p>

      <p>Courses: {student.courses.join(", ")}</p>

      <button onClick={() => toggleFavorite(student.id)}>
        {student.favorite ? "❤️ Favorite" : "🤍 Favorite"}
      </button>

      <button onClick={() => removeStudent(student.id)}>
        Remove Student
      </button>

    </div>

  );

};

export default StudentCard;