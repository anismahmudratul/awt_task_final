import React, { useContext } from 'react';

import { StudentContext } from '../context/StudentContext';

const SortControls = () => {

  const { setSort } = useContext(StudentContext);

  return (

    <div>

      <button onClick={() => setSort("default")}>
        Default
      </button>

      <button onClick={() => setSort("name")}>
        Name A-Z
      </button>

      <button onClick={() => setSort("gpa")}>
        GPA High to Low
      </button>

    </div>

  );

};

export default SortControls;