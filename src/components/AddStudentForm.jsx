import React, { useState, useContext } from 'react';
import { StudentContext } from '../context/StudentContext';

const AddStudentForm = ({ onSuccess }) => {

  const { students, addStudent } = useContext(StudentContext);

  const [name, setName] = useState("");
  const [id, setId] = useState("");
  const [major, setMajor] = useState("");
  const [gpa, setGpa] = useState("");
  const [courses, setCourses] = useState("");

  const [errors, setErrors] = useState({});

  const handleSubmit = (e) => {

    e.preventDefault();

    let newErrors = {};

    // Name validation
    if (name.trim() === "") {
      newErrors.name = "Name is required";
    }

    // ID validation
    if (id.trim() === "") {
      newErrors.id = "ID is required";
    }
    else if (!/^\d+$/.test(id)) {
      newErrors.id = "ID must be numeric";
    }
    else if (students.some(student => String(student.id) === id)) {
      newErrors.id = "ID already exists";
    }

    // Major validation
    if (major.trim() === "") {
      newErrors.major = "Major is required";
    }

    // GPA validation
    if (
      gpa.trim() === "" ||
      !Number.isFinite(Number(gpa)) ||
      Number(gpa) < 0 ||
      Number(gpa) > 4
    ) {
      newErrors.gpa = "GPA must be between 0 and 4.0";
    }

    setErrors(newErrors);

    if (Object.keys(newErrors).length === 0) {

      const newStudent = {

        id: Number(id),
        name: name,
        major: major,
        gpa: Number(gpa),
        courses: courses.split(",").map(course => course.trim()).filter(Boolean),
        favorite: false

      };

      addStudent(newStudent);

      // Reset form
      setName("");
      setId("");
      setMajor("");
      setGpa("");
      setCourses("");

      setErrors({});

      onSuccess();

    }

  };

  return (

    <div className="form-box">

      <h2>Add New Student</h2>

      <form onSubmit={handleSubmit}>

        <input
          type="text"
          placeholder="Full Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <p className="error">{errors.name}</p>

        <input
          type="text"
          placeholder="Student ID"
          value={id}
          onChange={(e) => setId(e.target.value)}
        />

        <p className="error">{errors.id}</p>

        <input
          type="text"
          placeholder="Major"
          value={major}
          onChange={(e) => setMajor(e.target.value)}
        />

        <p className="error">{errors.major}</p>

        <input
          type="number"
          step="0.01"
          placeholder="GPA"
          value={gpa}
          onChange={(e) => setGpa(e.target.value)}
        />

        <p className="error">{errors.gpa}</p>

        <input
          type="text"
          placeholder="Courses (React, JavaScript)"
          value={courses}
          onChange={(e) => setCourses(e.target.value)}
        />

        <button type="submit">
          Add Student
        </button>

      </form>

    </div>

  );

};

export default AddStudentForm;