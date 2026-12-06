
import StudentCard from "./components/StudentCard";
import StatBadge from "./components/StatBadge";
import DashboardHeader from "./components/DashboardHeader";
import "./App.css";

function App() {
  const students = [
    {
      name: "Rahim Ahmed",
      id: "101",
      avatar: "https://i.pravatar.cc/100?img=12",
      gpa: 3.8,
      major: "Computer Science",
      courses: [
        { courseName: "React", color: "#dbeafe" },
        { courseName: "JavaScript", color: "#fef3c7" }
      ]
    },
    {
      name: "Karim Hasan",
      id: "102",
      avatar: "https://i.pravatar.cc/100?img=13",
      gpa: 3.5,
      major: "Software Engineering",
      courses: [
        { courseName: "HTML", color: "#dbeafe" },
        { courseName: "CSS", color: "#fce7f3" }
      ]
    },
    {
      name: "Nusrat Jahan",
      id: "103",
      avatar: "https://i.pravatar.cc/100?img=44",
      gpa: 3.9,
      major: "Computer Science",
      courses: [
        { courseName: "React", color: "#dbeafe" },
        { courseName: "Python", color: "#dcfce7" }
      ]
    },
    {
      name: "Sakib Hossain",
      id: "104",
      avatar: "https://i.pravatar.cc/100?img=14",
      gpa: 3.6,
      major: "Information Technology",
      courses: [
        { courseName: "JavaScript", color: "#fef3c7" },
        { courseName: "Python", color: "#dcfce7" }
      ]
    }
  ];

  return (
    <div>
      <DashboardHeader />

      <div className="container">

        <h2>Dashboard Overview</h2>

        <div className="stats">
          <StatBadge
            label="Total Students"
            value={4}
          />

          <StatBadge
            label="Total Enrollments"
            value={8}
          />
        </div>

        <h2>All Students</h2>

        <div className="student-list">
          {students.map((student) => (
            <StudentCard
              key={student.id}
              name={student.name}
              id={student.id}
              avatar={student.avatar}
              gpa={student.gpa}
              major={student.major}
              courses={student.courses}
            />
          ))}
        </div>

      </div>
    </div>
  );
}

export default App;
