import React from 'react';

const SortControls = ({ setSort }) => {
  return (
    <div>
      <button onClick={() => setSort("default")}>
        Default
      </button>

      <button onClick={() => setSort("name")}>
        Sort by Name
      </button>

      <button onClick={() => setSort("gpa")}>
        Sort by GPA
      </button>
    </div>
  );
};

export default SortControls;