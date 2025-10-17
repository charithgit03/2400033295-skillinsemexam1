import React, { useState } from "react";
import "./App.css";

const App = () => {
  const initialData = [
    { name: "Alice", department: "HR", salary: 50000 },
    { name: "Bob", department: "IT", salary: 70000 },
    { name: "Charlie", department: "Finance", salary: 60000 },
    { name: "David", department: "IT", salary: 55000 }
  ];

  const [data, setData] = useState(
    [...initialData].sort((a, b) => a.salary - b.salary)
  );
  const [sortConfig, setSortConfig] = useState({ key: "salary", direction: "asc" });

  const handleSort = (key) => {
    let direction = "asc";
    if (sortConfig.key === key && sortConfig.direction === "asc") {
      direction = "desc";
    }
    const sortedData = [...data].sort((a, b) => {
      if (typeof a[key] === "string") {
        return direction === "asc"
          ? a[key].localeCompare(b[key])
          : b[key].localeCompare(a[key]);
      } else {
        return direction === "asc" ? a[key] - b[key] : b[key] - a[key];
      }
    });
    setData(sortedData);
    setSortConfig({ key, direction });
  };

  return (
    <div className="table-container">
      <h2>Employee Table</h2>
      <table>
        <thead>
          <tr>
            <th onClick={() => handleSort("name")}>Name</th>
            <th onClick={() => handleSort("department")}>Department</th>
            <th onClick={() => handleSort("salary")}>Salary</th>
          </tr>
        </thead>
        <tbody>
          {data.map((emp, index) => (
            <tr key={index}>
              <td>{emp.name}</td>
              <td>{emp.department}</td>
              <td>{emp.salary}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default App;
