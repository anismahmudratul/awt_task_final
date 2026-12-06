
import PropTypes from "prop-types";

function CourseTag(props) {
  return (
    <span
      className="course-tag"
      style={{ backgroundColor: props.color }}
    >
      {props.courseName}
    </span>
  );
}

CourseTag.propTypes = {
  courseName: PropTypes.string,
  color: PropTypes.string,
};

export default CourseTag;
