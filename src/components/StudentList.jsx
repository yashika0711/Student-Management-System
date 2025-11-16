import React from 'react';
import { Link } from 'react-router-dom';
import StudentItem from '../StudentItem';

let StudentList = ({ students, deleteStudent, updateStudent }) => {
  return (
    <div className="student-list">
      <Link to="/" className="back-btn">Back to Home</Link>
      {students.length === 0 ? (
        <p>No students added yet.</p>
      ) : (
        <table>
          <thead>
            <tr>
              <th>Name</th>
              <th>Email</th>
              <th>Course</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {students.map((student, index) => (
              <StudentItem
                key={index}
                student={student}
                deleteStudent={deleteStudent}
                updateStudent={updateStudent}
              />
            ))}
          </tbody>
        </table>
      )}
    </div>
  )
}

export default StudentList
