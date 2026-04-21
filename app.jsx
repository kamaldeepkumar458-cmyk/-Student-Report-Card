import React, { useState } from "react";
import Header from "./components/Header";
import StudentTable from "./components/StudentTable";
import AddStudentForm from "./components/AddStudentForm";
import "./App.css";

function App() {
  // State to store students
  const [students, setStudents] = useState([
    { id: 1, name: "Rahul", score: 75 },
    { id: 2, name: "Aman", score: 35 },
  ]);

  // Function to update score
  const updateScore = (id, newScore) => {
    setStudents(
      students.map((student) =>
        student.id === id
          ? { ...student, score: Number(newScore) }
          : student
      )
    );
  };

  // Function to add new student
  const addStudent = (name, score) => {
    const newStudent = {
      id: Date.now(),
      name,
      score: Number(score),
    };
    setStudents([...students, newStudent]);
  };

  return (
    <div className="container">
      <Header />
      <AddStudentForm addStudent={addStudent} />
      <StudentTable
        students={students}
        updateScore={updateScore}
      />
    </div>
  );
}

export default App;