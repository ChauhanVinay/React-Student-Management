import React, { createContext, useState } from "react";

export const StudentContext = createContext();

export const StudentProvider = ({ children }) => {
    const [students, setStudents] = useState([]);

    const addStudent = (student) => {
        // FIXED: Spread the previous students array, not the single object
        setStudents([...students, { ...student, id: Date.now() }]);
    };

    const updateStudent = (updatedStudent) => {
        setStudents(students.map(s => s.id === updatedStudent.id ? updatedStudent : s));
    };

    return (
        <StudentContext.Provider value={{ students, addStudent, updateStudent }}>
            {children}
        </StudentContext.Provider>
    );
};