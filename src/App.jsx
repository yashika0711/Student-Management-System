import React, { useEffect, useState } from 'react';
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import HomePage from './components/HomePage';
import AddStudent from './AddStudent';
import StudentList from './components/StudentList';

let App = () => {
  const [students, setStudents] = useState([]);

  useEffect(() => {
    const storedStudents = JSON.parse(localStorage.getItem('students')) || [];
    setStudents(storedStudents);
  }, []);

  useEffect(() => {
    localStorage.setItem('students', JSON.stringify(students));
  }, [students]);

  let addStudent = (student) => {
    setStudents([...students, student]);
  };

  let deleteStudent = (email) => {
    setStudents(students.filter(student => student.email !== email));
  };

  let updateStudent = (updatedStudent) => {
    setStudents(students.map(student =>
      student.email === updatedStudent.email ? updatedStudent : student
    ));
  };
  return (
    <Router>
      <section className="app">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route
            path="/student-management"
            element={
              <aside>
                <h2>Student Management</h2>
                <AddStudent addStudent={addStudent} />
                <StudentList students={students} deleteStudent={deleteStudent} updateStudent={updateStudent} />
              </aside>
            }
          />
        </Routes>
      </section>
    </Router>
  );

}

export default App
