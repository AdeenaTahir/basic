import React, { useState, useEffect } from 'react';
import './App.css';
import Header from './components/Header';
import SearchBar from './components/SearchBar';
import AddStudentForm from './components/AddStudentForm';
import StudentList from './components/StudentList';
import CourseFilter from './components/CourseFilter'; 
import StudentModal from './components/StudentModal'; 
import ExportButton from './components/ExportButton';  

function App() {
  const [students, setStudents] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [showForm, setShowForm] = useState(false);
  const [selectedCourse, setSelectedCourse] = useState('All Courses');  
  const [selectedStudent, setSelectedStudent] = useState(null);  
  const [darkMode, setDarkMode] = useState(false);  

  
  useEffect(() => {
    const savedStudents = localStorage.getItem('students');
    const savedDarkMode = localStorage.getItem('darkMode');
    
    if (savedStudents) {
      setStudents(JSON.parse(savedStudents));
    } else {
    
      const initialStudents = [
        { id: 1, name: 'Roha Nisar', age: 20, course: 'Computer Science', email: 'roha@example.com' },
        { id: 2, name: 'Lyna Noor', age: 21, course: 'Physics', email: 'lyna@example.com' },
        { id: 3, name: 'Adeena Tahir', age: 18, course: 'Computer Science', email: 'adeena@example.com' }
      ];
      setStudents(initialStudents);
    }
    
    if (savedDarkMode === 'true') {
      setDarkMode(true);
    }
  }, []);

  
  useEffect(() => {
    if (students.length > 0) {
      localStorage.setItem('students', JSON.stringify(students));
    }
  }, [students]);

  
  useEffect(() => {
    if (darkMode) {
      document.body.classList.add('dark-mode');
      localStorage.setItem('darkMode', 'true');
    } else {
      document.body.classList.remove('dark-mode');
      localStorage.setItem('darkMode', 'false');
    }
  }, [darkMode]);

  useEffect(() => {
    console.log('Students updated:', students.length);
  }, [students]);

  const addStudent = (newStudent) => {
    const studentWithId = {
      ...newStudent,
      id: Date.now()
    };
    setStudents([...students, studentWithId]);
    setShowForm(false);
  };

  const deleteStudent = (id) => {
    const confirmed = window.confirm('Are You Sure?');
    if (confirmed) {
      setStudents(students.filter(student => student.id !== id));
    }
  };

  
  const filteredStudents = students.filter(student => {
    const matchesSearch = 
      student.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      student.course.toLowerCase().includes(searchQuery.toLowerCase()) ||
      student.email.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesCourse = 
      selectedCourse === 'All Courses' || 
      student.course === selectedCourse;
    
    return matchesSearch && matchesCourse;
  });

  return (
    <div className="App">
      <Header 
        title="Student Management System" 
        totalStudents={students.length}
        darkMode={darkMode}
        onToggleDarkMode={() => setDarkMode(!darkMode)}
      />

      <div className="container">
       
        <div className="controls-row">
          <SearchBar 
            searchQuery={searchQuery}
            onSearchChange={setSearchQuery}
          />
          
          
          <CourseFilter
            selectedCourse={selectedCourse}
            onCourseChange={setSelectedCourse}
          />
        </div>

        
        <div className="buttons-row">
          <button 
            className="btn-primary"
            onClick={() => setShowForm(!showForm)}
          >
            {showForm ? 'Close Form' : '+ Add New Student'}
          </button>
          
          
          <ExportButton students={students} />
        </div>

        {showForm && (
          <AddStudentForm 
            onAddStudent={addStudent}
            onCancel={() => setShowForm(false)}
          />
        )}

        <StudentList 
          students={filteredStudents}
          onDeleteStudent={deleteStudent}
          searchQuery={searchQuery}
          onCardClick={setSelectedStudent}  
        />
      </div>

      
      <StudentModal
        student={selectedStudent}
        onClose={() => setSelectedStudent(null)}
      />
    </div>
  );
}

export default App;