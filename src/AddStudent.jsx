import React, { useState } from 'react';


let AddStudent = ({ addStudent }) => {
    let [name, setName] = useState('');
    let [email, setEmail] = useState('');
    let [course, setCourse] = useState('');

    let handleSubmit = (e) => {
        e.preventDefault();

        if (name && email && course) {
            const newStudent = { name, email, course };
            addStudent(newStudent);
            setName('');
            setEmail('');
            setCourse('');
        } else {
            alert('Please fill out all fields.');
        }
    };
    return (
        <form onSubmit={handleSubmit} className="form">
            <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Name"
                required
            />
            <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Email"
                required
            />
            <input
                type="text"
                value={course}
                onChange={(e) => setCourse(e.target.value)}
                placeholder="Course"
                required
            />
            <button type="submit">Add Student</button>
        </form>
    )
}

export default AddStudent
