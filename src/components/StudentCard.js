import React, { useState } from 'react';

function StudentCard({ student, onDelete, onCardClick }) {  
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div 
      className={`student-card ${isHovered ? 'hovered' : ''}`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={() => onCardClick(student)} 
      style={{ cursor: 'pointer' }} 
    >
      <div className="avatar">
        {student.name.charAt(0).toUpperCase()}
      </div>

      <div className="student-info">
        <h3>{student.name}</h3>
        <p className="age">📅 Age: {student.age} years</p>
        <p className="course">📚 {student.course}</p>
        <p className="email">📧 {student.email}</p> 
      </div>

      <button 
        className="delete-btn"
        onClick={(e) => {
          e.stopPropagation(); 
          onDelete(student.id);
        }}
        title="Delete student"
      >
        🗑️
      </button>
    </div>
  );
}

export default StudentCard;