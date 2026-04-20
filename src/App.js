import React, { useState } from "react";
import "./App.css";

function App() {
  const [students, setStudents] = useState([
    {
      id: 1,
      name: "Shafeen",
      rollNo: "101",
      course: "B.Tech",
      email: "shafeen@gmail.com"
    }
  ]);

  const [form, setForm] = useState({
    name: "",
    rollNo: "",
    course: "",
    email: ""
  });

  const [editId, setEditId] = useState(null);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleAdd = () => {
    if (!form.name || !form.rollNo) return;

    const newStudent = {
      id: Date.now(),
      ...form
    };

    setStudents([...students, newStudent]);

    setForm({
      name: "",
      rollNo: "",
      course: "",
      email: ""
    });
  };

  const handleEdit = (student) => {
    setForm(student);
    setEditId(student.id);
  };

  const handleSave = () => {
    const updated = students.map((stu) =>
      stu.id === editId ? { ...form, id: editId } : stu
    );

    setStudents(updated);

    setEditId(null);

    setForm({
      name: "",
      rollNo: "",
      course: "",
      email: ""
    });
  };

  const handleDelete = (id) => {
    setStudents(students.filter((stu) => stu.id !== id));
  };

  return (
    <div className="app">
      <h1>🎓 Smart Student Profile</h1>

      <h2>Total Students Uploaded: {students.length}</h2>

      <div className="form">
        <input
          type="text"
          name="name"
          placeholder="Enter Name"
          value={form.name}
          onChange={handleChange}
        />

        <input
          type="text"
          name="rollNo"
          placeholder="Enter Roll No"
          value={form.rollNo}
          onChange={handleChange}
        />

        <input
          type="text"
          name="course"
          placeholder="Enter Course"
          value={form.course}
          onChange={handleChange}
        />

        <input
          type="email"
          name="email"
          placeholder="Enter Email"
          value={form.email}
          onChange={handleChange}
        />

        {editId ? (
          <button onClick={handleSave}>Save</button>
        ) : (
          <button onClick={handleAdd}>Add Student</button>
        )}
      </div>

      <div className="students">
        {students.map((stu) => (
          <div className="card" key={stu.id}>
            <h3>{stu.name}</h3>
            <p>Roll No: {stu.rollNo}</p>
            <p>Course: {stu.course}</p>
            <p>Email: {stu.email}</p>

            <button onClick={() => handleEdit(stu)}>Edit</button>
            <button onClick={() => handleDelete(stu.id)}>Delete</button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;
