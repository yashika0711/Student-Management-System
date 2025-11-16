import React from 'react'
import { Link } from 'react-router-dom'

let HomePage = () => {
    return (
        <article className="home">
            <header>
                <h1>Welcome to Student Management</h1>
            </header>

            <main>
                <p>This application allows you to manage students with the following features:</p>
                <ul>
                    <li>Add a new student with their name, email, and course.</li>
                    <li>View the list of added students in a table format.</li>
                    <li>Delete or edit student details.</li>
                    <li>Student data is saved in localStorage for persistence.</li>
                </ul>

                <Link to="/student-management" className="start-btn">Start Managing Students</Link>
            </main>

            <footer>
                <p>&copy; 2025 Student Management App</p>
            </footer>
        </article>
    )
}

export default HomePage
