import React, { useContext } from 'react';

import { ThemeContext } from '../context/ThemeContext';
import { StudentContext } from '../context/StudentContext';

const DashboardHeader = () => {

  const { theme, toggleTheme } = useContext(ThemeContext);

  const { students } = useContext(StudentContext);

  const favoriteCount = students.filter(
    student => student.favorite
  ).length;

  return (

    <div className="header">

      <h1>Student Dashboard</h1>

      <p>Welcome to Student Management System</p>

      <nav>
        <a href="#">Home</a>
        <a href="#">Students</a>
        <a href="#">Courses</a>
      </nav>

      <h3>Total Favorites: {favoriteCount}</h3>

      <button onClick={toggleTheme}>
        {theme === "light" ? "Dark Mode" : "Light Mode"}
      </button>

    </div>

  );

};

export default DashboardHeader;