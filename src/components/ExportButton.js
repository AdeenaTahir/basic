import React from 'react';

function ExportButton({ students }) {
  const exportToCSV = () => {
    if (students.length === 0) {
      alert('There is no new student to export!');
      return;
    }

   
    const headers = ['Name', 'Age', 'Course', 'Email', 'ID'];
    
    
    const rows = students.map(s => [
      s.name,
      s.age,
      s.course,
      s.email,
      s.id
    ]);
    
    
    const csvContent = [
      headers.join(','),
      ...rows.map(row => row.join(','))
    ].join('\n');
    
   
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = window.URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `students_${new Date().toISOString().split('T')[0]}.csv`;
    link.click();
    window.URL.revokeObjectURL(url);
    
    alert('CSV file is downloaded !');
  };

  return (
    <button className="btn-export" onClick={exportToCSV}>
      📥 Export to CSV
    </button>
  );
}

export default ExportButton;