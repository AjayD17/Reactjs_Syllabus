import React from "react";

function StudentList() {
  const students = [
    { name: "Ajay", mark: 40 },
    { name: "Thowfeek", mark: 50 },
    { name: "Gokul", mark: 70 },
    { name: "Anu", mark: 90 },
    { name: "Kumar", mark: 25 },
  ];

  // filter → only pass students
  const passed = students.filter((s) => s.mark >= 35);

  // sort → ascending marks
  const sorted = [...passed].sort((a, b) => b.mark - a.mark);

  return (
    <div>
      <h2>Pass Students (Sorted by Marks):</h2>
      <ul>
        {sorted.map((s, i) => (
          <li key={i}>
            {s.name} - {s.mark}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default StudentList;
