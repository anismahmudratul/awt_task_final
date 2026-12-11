import React, { useContext, useState, useEffect } from 'react';

import DashboardHeader from './components/DashboardHeader';
import StudentCard from './components/StudentCard';
import SearchBar from './components/SearchBar';
import SortControls from './components/SortControls';
import AddStudentForm from './components/AddStudentForm';

import { StudentContext } from './context/StudentContext';
import { ThemeContext } from './context/ThemeContext';

function App() {

  const { students, search, sort } = useContext(StudentContext);

  const { theme } = useContext(ThemeContext);

  const [message, setMessage] = useState(false);

  // Success message
  useEffect(() => {

    if (message) {

      const timer = setTimeout(() => {
        setMessage(false);
      }, 3000);

      return () => clearTimeout(timer);

    }

  }, [message]);

  // Browser title
  useEffect(() => {

    document.title = `Dashboard - ${students.length} Students`;

  }, [students.length]);

  // Search
  let filteredStudents = students.filter(student => {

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

    filteredStudents.sort((a, b) =>
      b.gpa - a.gpa
    );

  }

  return (

    <div className={`app ${theme}`}>

      <DashboardHeader />

      <div className="container">

        <AddStudentForm onSuccess={() => setMessage(true)} />

        {message && (

          <h3 className="success">
            Student Added Successfully!
          </h3>

        )}

        <h2>Student List</h2>

        <SearchBar />

        <SortControls />

        <div className="student-list">

          {filteredStudents.length > 0 ? (

            filteredStudents.map(student => (

              <StudentCard
                key={student.id}
                student={student}
              />

            ))

          ) : (

            <h3>No Students Found</h3>

          )}

        </div>

      </div>

    </div>

  );

}

export default App;