import React from 'react';
import StudentCard from './StudentCard';

function StudentList({ students, onDeleteStudent, searchQuery, onCardClick }) {
  
  if (students.length === 0 && !searchQuery) {
    return (
      <div className="empty-state">
        <h2>😔No New Student</h2>
        <p>Add New Student!</p>
      </div>
    );
  }

  if (students.length === 0 && searchQuery) {
    return (
      <div className="empty-state">
        <h2>🔍 No result found</h2>
        <p>"{searchQuery}" No student here</p>
      </div>
    );
  }

  return (
    <div className="student-list">
      <h2>Students List ({students.length})</h2>
      <div className="cards-container">
        {students.map((student) => (
          <StudentCard
            key={student.id}
            student={student}
            onDelete={onDeleteStudent}
            onCardClick={onCardClick}  
          />
        ))}
      </div>
    </div>
  );
}

export default StudentList;