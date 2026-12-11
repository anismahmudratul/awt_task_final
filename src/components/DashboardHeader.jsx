import React from 'react';

const DashboardHeader = ({ favoriteCount }) => {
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

    </div>
  );
};

export default DashboardHeader;