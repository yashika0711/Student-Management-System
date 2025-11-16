
import React, { useState } from 'react'

let StudentItem = ({ student, deleteStudent, updateStudent }) => {
    let [isEditing, setIsEditing] = useState(false);
    let [updatedStudent, setUpdatedStudent] = useState(student);

    let handleEdit = () => {
        setIsEditing(true);
    };

    let handleCancel = () => {
        setIsEditing(false);
        setUpdatedStudent(student);
    };

    let handleSave = () => {
        updateStudent(updatedStudent);
        setIsEditing(false);
    };

    let handleChange = (e) => {
        const { name, value } = e.target;
        setUpdatedStudent({ ...updatedStudent, [name]: value });
    };
    return (
        <tr>
            <td>
                {isEditing ? (
                    <input
                        type="text"
                        name="name"
                        value={updatedStudent.name}
                        onChange={handleChange}
                    />
                ) : (
                    student.name
                )}
            </td>
            <td>
                {isEditing ? (
                    <input
                        type="email"
                        name="email"
                        value={updatedStudent.email}
                        onChange={handleChange}
                    />
                ) : (
                    student.email
                )}
            </td>
            <td>
                {isEditing ? (
                    <input
                        type="text"
                        name="course"
                        value={updatedStudent.course}
                        onChange={handleChange}
                    />
                ) : (
                    student.course
                )}
            </td>
            <td>
                {isEditing ? (
                    <>
                        <button onClick={handleSave}>Save</button>
                        <button onClick={handleCancel}>Cancel</button>
                    </>
                ) : (
                    <>
                        <button onClick={() => deleteStudent(student.email)}>Delete</button>
                        <button onClick={handleEdit}>Edit</button>
                    </>
                )}
            </td>
        </tr>
    )
}

export default StudentItem
