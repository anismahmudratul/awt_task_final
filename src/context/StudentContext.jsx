import React, { createContext, useState, useEffect } from 'react';

export const StudentContext = createContext();

const defaultStudents = [
  {
    id: 101,
    name: "Rahim",
    major: "Computer Science",
    gpa: 3.8,
    courses: ["React", "JavaScript"],
    favorite: false
  },
  {
    id: 102,
    name: "Karim",
    major: "Business",
    gpa: 3.5,
    courses: ["Marketing", "Finance"],
    favorite: false
  },
  {
    id: 103,
    name: "Sakib",
    major: "Computer Science",
    gpa: 3.9,
    courses: ["Python", "React"],
    favorite: false
  },
  {
    id: 104,
    name: "Nusrat",
    major: "English",
    gpa: 3.6,
    courses: ["English", "Writing"],
    favorite: false
  }
];

export const StudentProvider = ({ children }) => {

  const [students, setStudents] = useState(() => {

    const savedData = localStorage.getItem("students");

    if (savedData) {
      return JSON.parse(savedData);
    }

    return defaultStudents;
  });

  const [search, setSearch] = useState("");

  const [sort, setSort] = useState("default");

  // Save data in localStorage
  useEffect(() => {

    localStorage.setItem("students", JSON.stringify(students));

  }, [students]);

  // Add student
  const addStudent = (student) => {

    setStudents([...students, student]);

  };

  // Remove student
  const removeStudent = (id) => {

    setStudents(students.filter(student => student.id !== id));

  };

  // Favorite student
  const toggleFavorite = (id) => {

    const updatedStudents = students.map(student => {

      if (student.id === id) {

        return {
          ...student,
          favorite: !student.favorite
        };

      }

      return student;

    });

    setStudents(updatedStudents);

  };

  return (

    <StudentContext.Provider value={{
      students,
      search,
      setSearch,
      sort,
      setSort,
      addStudent,
      removeStudent,
      toggleFavorite
    }}>

      {children}

    </StudentContext.Provider>

  );

};