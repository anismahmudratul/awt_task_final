import React, { useState, useEffect } from 'react';

import DashboardHeader from './components/DashboardHeader';
import StudentCard from './components/StudentCard';
import SearchBar from './components/SearchBar';
import SortControls from './components/SortControls';

function App() {

  const [students, setStudents] = useState([]);

  const [search, setSearch] = useState("");

  const [sort, setSort] = useState("default");

  const [loading, setLoading] = useState(true);

  // Load student data
  useEffect(() => {

    setTimeout(() => {

      const data = [
        {
          id: 101,
          name: "Rahim",
          major: "Computer Science",
          gpa: 3.8,
          avatar: "https://i.pravatar.cc/150?img=11",
          favorite: false
        },
        {
          id: 102,
          name: "Karim",
          major: "Business",
          gpa: 3.5,
          avatar: "https://i.pravatar.cc/150?img=12",
          favorite: false
        },
        {
          id: 103,
          name: "Sakib",
          major: "Computer Science",
          gpa: 3.9,
          avatar: "https://i.pravatar.cc/150?img=13",
          favorite: false
        },
        {
          id: 104,
          name: "Nusrat",
          major: "English",
          gpa: 3.6,
          avatar: "https://i.pravatar.cc/150?img=44",
          favorite: false
        }
      ];

      setStudents(data);
      setLoading(false);

    }, 1500);

  }, []);

  // Update browser title
  useEffect(() => {
    document.title = `Dashboard - ${filteredStudents.length} Students`;
  });

  // Favorite toggle
  const toggleFavorite = (id) => {

    const updatedStudents = students.map((student) => {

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

  // Remove student
  const removeStudent = (id) => {
    setStudents(students.filter(student => student.id !== id));
  };

  // Search students
  let filteredStudents = students.filter((student) => {

    return (
      student.name.toLowerCase().includes(search.toLowerCase()) ||
      student.major.toLowerCase().includes(search.toLowerCase())
    );

  });

  // Sorting
  if (sort === "name") {
    filteredStudents.sort((a, b) =>
      a.name.localeCompare(b.name)
    );
  }

  if (sort === "gpa") {
    filteredStudents.sort((a, b) => b.gpa - a.gpa);
  }

  // Count favorites
  const favoriteCount = students.filter(
    student => student.favorite
  ).length;

  return (
    <div className="app">

      <DashboardHeader favoriteCount={favoriteCount} />

      <h2>Student List</h2>

      <SearchBar
        search={search}
        setSearch={setSearch}
      />

      <SortControls setSort={setSort} />

      {loading ? (

        <h2>Loading Students...</h2>

      ) : (

        <div className="student-list">

          {filteredStudents.map((student) => (

            <StudentCard
              key={student.id}
              student={student}
              toggleFavorite={toggleFavorite}
              removeStudent={removeStudent}
            />

          ))}

        </div>

      )}

    </div>
  );
}

export default App;