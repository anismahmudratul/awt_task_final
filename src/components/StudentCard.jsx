
import PropTypes from "prop-types";
import CourseTag from "./CourseTag";

function StudentCard(props) {
  return (
    <div className="student-card">
      <img src={props.avatar} alt={props.name} />

      <h2>{props.name}</h2>

      <p>Student ID: {props.id}</p>
      <p>Major: {props.major}</p>
      <p>GPA: {props.gpa}</p>

      <h4>Courses:</h4>

      <div>
        {props.courses.map((course, index) => (
          <CourseTag
            key={index}
            courseName={course.courseName}
            color={course.color}
          />
        ))}
      </div>
    </div>
  );
}

StudentCard.propTypes = {
  name: PropTypes.string,
  id: PropTypes.string,
  avatar: PropTypes.string,
  gpa: PropTypes.number,
  major: PropTypes.string,
  courses: PropTypes.arrayOf(
    PropTypes.shape({
      courseName: PropTypes.string,
      color: PropTypes.string,
    })
  ),
};

export default StudentCard;
