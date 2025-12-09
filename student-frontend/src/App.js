import React, { useState, useEffect } from "react";
import axios from "axios";
import Swal from "sweetalert2";
import "./App.css";

function App() {
  const [rollNo, setRollNo] = useState("");
  const [name, setName] = useState("");
  const [branch, setBranch] = useState("");
  const [list, setList] = useState([]);

  // Popup state
  const [showPopup, setShowPopup] = useState(false);
  const [editId, setEditId] = useState(null);

  // Load students
  const fetchStudents = async () => {
    const res = await axios.get("http://localhost:8080/api/students");
    setList(res.data);
  };

  useEffect(() => {
    fetchStudents();
  }, []);

  // Add student
  const addStudent = async () => {
    try {
      await axios.post("http://localhost:8080/api/students", {
        rollNo: Number(rollNo),
        name,
        branch,
      });

      Swal.fire("Success", "Student added!", "success");
      setRollNo("");
      setName("");
      setBranch("");
      fetchStudents();

    } catch (error) {
      if (error.response && error.response.status === 409) {
        Swal.fire("Duplicate", "Roll number already exists!", "warning");
      } else {
        Swal.fire("Error", error.response?.data || "Something went wrong!", "error");
      }
    }
  };

  // Open update popup
  const openPopup = (stu) => {
    setEditId(stu.id);
    setRollNo(stu.rollNo);
    setName(stu.name);
    setBranch(stu.branch);
    setShowPopup(true);
  };

  // Update student
  const updateStudent = async () => {
    try {
      await axios.put(`http://localhost:8080/api/students/${editId}`, {
        rollNo,
        name,
        branch,
      });

      Swal.fire("Updated", "Student updated successfully!", "success");
      setShowPopup(false);
      fetchStudents();

    } catch (error) {
      if (error.response && error.response.status === 409) {
        Swal.fire("Duplicate", "Roll number already exists!", "warning");
      } else {
        Swal.fire("Error", error.response?.data || "Something went wrong!", "error");
      }
    }
  };

  // Delete student
  const deleteStudent = async (id) => {
    await axios.delete(`http://localhost:8080/api/students/${id}`);
    Swal.fire("Deleted", "Student removed!", "success");
    fetchStudents();
  };

  return (
    <div className="page">
      <h1 className="title">Student Management</h1>

      {/* Add Form */}
      <div className="form-container">
        <input className="input-box" placeholder="Roll No" value={rollNo}
               onChange={(e) => setRollNo(e.target.value)} />

        <input className="input-box" placeholder="Name" value={name}
               onChange={(e) => setName(e.target.value)} />

        <input className="input-box" placeholder="Branch" value={branch}
               onChange={(e) => setBranch(e.target.value)} />

        <button className="add-btn" onClick={addStudent}>Add Student</button>
      </div>

      {/* Table */}
      <table className="student-table">
        <thead>
          <tr>
            <th>Roll No</th>
            <th>Name</th>
            <th>Branch</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {list.map((stu) => (
            <tr key={stu.id}>
              <td>{stu.rollNo}</td>
              <td>{stu.name}</td>
              <td>{stu.branch}</td>
              <td>
                <button className="delete-btn" onClick={() => deleteStudent(stu.id)}>Delete</button>
                <button className="update-btn" onClick={() => openPopup(stu)}>Update</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* Update Popup */}
      {showPopup && (
        <div className="popup-overlay">
          <div className="popup-box">
            <h2>Update Student</h2>

            <input className="input-box" value={rollNo}
                   onChange={(e) => setRollNo(e.target.value)} />

            <input className="input-box" value={name}
                   onChange={(e) => setName(e.target.value)} />

            <input className="input-box" value={branch}
                   onChange={(e) => setBranch(e.target.value)} />

            <button className="save-btn" onClick={updateStudent}>Save</button>
            <button className="cancel-btn" onClick={() => setShowPopup(false)}>Cancel</button>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
