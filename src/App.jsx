import React from "react";
import { useState } from "react";
import axios, { Axios } from "axios";

function App() {
  const [name, setName] = useState("");
  const [age, setAge] = useState("");
  const [dataList, setDataList] = useState([]);

  const handleAddData = async () => {
    if (!name.trim() || !age.trim()) {
      alert("Bala Ass Nakos Karu Plzz");
      return;
    }

    try {
      await axios.post("http://localhost:8080/students/addstudent", {
        name: name,
        age: age,
      });
      alert("Data Added Successfully");
      setName("");
      setAge("");
    } catch (error) {
      alert("Backend Madhe Problem aahe Bala");
    }
  };

  const handleGetAllData = async () => {
    try {
      const response = await axios.get(
        "http://localhost:8080/students/allstudents",
      );
      console.log("aat aalay");

      setDataList(response.data);
    } catch (error) {
      alert("API nit lihi Bala");
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      <button
        onClick={handleGetAllData}
        style={{ position: "absolute", top: 20, right: 20 }}
      >
        Get All Data
      </button>
      <h2>Add User</h2>
      <div>
        <input
          type="text"
          placeholder="Enter Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
      </div>
      <br />

      <div>
        <input
          type="text"
          placeholder="Enter Age"
          value={age}
          onChange={(e) => setAge(e.target.value)}
        />
      </div>
      <br />

      <button onClick={handleAddData}>Add Data</button>
      <hr />

      <h3>All Data</h3>
      <ul>
        {dataList.map((item, index) => (
          <li key={index}>
            {item.name} - {item.age}
          </li>
        ))}
      </ul>
    </div>
  );
}
export default App;
