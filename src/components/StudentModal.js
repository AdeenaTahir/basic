import React from 'react';

function StudentModal({ student, onClose }) {
  if (!student) return null;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose}>✕</button>
        
        <div className="modal-avatar">
          {student.name.charAt(0).toUpperCase()}
        </div>
        
        <h2 className="modal-title">{student.name}</h2>
        
        <div className="modal-details">
          <div className="detail-row">
            <span className="detail-label">📅 Age:</span>
            <span className="detail-value">{student.age} years</span>
          </div>
          
          <div className="detail-row">
            <span className="detail-label">📚 Course:</span>
            <span className="detail-value">{student.course}</span>
          </div>
          
          <div className="detail-row">
            <span className="detail-label">📧 Email:</span>
            <span className="detail-value">{student.email}</span>
          </div>
          
          <div className="detail-row">
            <span className="detail-label">🆔 Student ID:</span>
            <span className="detail-value">{student.id}</span>
          </div>
        </div>

        <button className="modal-btn-close" onClick={onClose}>
          Close
        </button>
      </div>
    </div>
  );
}

export default StudentModal;