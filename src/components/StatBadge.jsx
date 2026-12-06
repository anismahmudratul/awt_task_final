
import PropTypes from "prop-types";

function StatBadge(props) {
  return (
    <div className="stat-badge">
      <p>{props.label}</p>
      <h3>{props.value}</h3>
    </div>
  );
}

StatBadge.propTypes = {
  label: PropTypes.string,
  value: PropTypes.oneOfType([
    PropTypes.string,
    PropTypes.number
  ]),
};

export default StatBadge;
