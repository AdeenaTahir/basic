import React from 'react';

function CourseFilter({ selectedCourse, onCourseChange }) {
  const courses = [
    'All Courses',
    'Computer Science',
    'Mathematics',
    'Physics',
    'Chemistry',
    'Biology'
  ];

  return (
    <div className="course-filter">
      <label> Filter by Course:</label>
      <select 
        value={selectedCourse} 
        onChange={(e) => onCourseChange(e.target.value)}
        className="course-select"
      >
        {courses.map(course => (
          <option key={course} value={course}>
            {course}
          </option>
        ))}
      </select>
    </div>
  );
}

export default CourseFilter;