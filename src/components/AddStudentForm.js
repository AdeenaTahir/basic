import React, { useState } from 'react';

function AddStudentForm({ onAddStudent, onCancel }) {
  const [formData, setFormData] = useState({
    name: '',
    age: '',
    course: '',
    email: ''  
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (!formData.name || !formData.age || !formData.course || !formData.email) {
      alert('Enter complete Data!');
      return;
    }

    if (formData.age < 15 || formData.age > 100) {
      alert('Enter Age B/W 15-100 !');
      return;
    }

    
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
      alert('Enter Valid email address !');
      return;
    }

    onAddStudent(formData);
    setFormData({ name: '', age: '', course: '', email: '' });
  };

  return (
    <form className="add-form" onSubmit={handleSubmit}>
      <h3>Add new student</h3>
      
      <div className="form-group">
        <label>Name:</label>
        <input
          type="text"
          name="name"
          value={formData.name}
          onChange={handleChange}
          placeholder=" Enter name..."
        />
      </div>

      <div className="form-group">
        <label>Age:</label>
        <input
          type="number"
          name="age"
          value={formData.age}
          onChange={handleChange}
          placeholder="Enter age..."
          min="15"
          max="100"
        />
      </div>

    
      <div className="form-group">
        <label>Email:</label>
        <input
          type="email"
          name="email"
          value={formData.email}
          onChange={handleChange}
          placeholder="Enter email address"
        />
      </div>

      <div className="form-group">
        <label>Course:</label>
        <select 
          name="course" 
          value={formData.course}
          onChange={handleChange}
        >
          <option value="">Select Course</option>
          <option value="Computer Science">Computer Science</option>
          <option value="Mathematics">Mathematics</option>
          <option value="Physics">Physics</option>
          <option value="Chemistry">Chemistry</option>
          <option value="Biology">Biology</option>
        </select>
      </div>

      <div className="form-buttons">
        <button type="submit" className="btn-success">
          ✓ Add Student
        </button>
        <button 
          type="button" 
          className="btn-cancel"
          onClick={onCancel}
        >
          ✕ Cancel
        </button>
      </div>
    </form>
  );
}

export default AddStudentForm;