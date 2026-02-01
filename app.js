document.addEventListener("DOMContentLoaded", () => {

  let students = JSON.parse(localStorage.getItem("students")) || [];

  const form = document.getElementById("studentForm");
  const table = document.getElementById("studentTable");
  const error = document.getElementById("error");
  const total = document.getElementById("total");

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    const name = document.getElementById("name").value.trim();
    const age = Number(document.getElementById("age").value);
    const marks = Number(document.getElementById("marks").value);

    if (!name || !age || !marks) {
      error.textContent = "All fields are required.";
      return;
    }

    if (age < 18) {
      error.textContent = "Students under 18 are not allowed.";
      return;
    }

    if (marks < 0 || marks > 100) {
      error.textContent = "Marks must be between 0 and 100.";
      return;
    }

    error.textContent = "";

    students.push({ name, age, marks });
    saveAndRender();
    form.reset();
  });

  function getGrade(marks) {
    if (marks >= 90) return { text: "A+", class: "green" };
    if (marks >= 80) return { text: "A1", class: "green" };
    if (marks >= 70) return { text: "A", class: "blue" };
    if (marks >= 60) return { text: "B", class: "blue" };
    if (marks >= 50) return { text: "C", class: "yellow" };
    if (marks >= 40) return { text: "Average", class: "yellow" };
    return { text: "Fail", class: "red" };
  }

  function saveAndRender() {
    localStorage.setItem("students", JSON.stringify(students));
    renderStudents();
  }

  function renderStudents() {
    table.innerHTML = "";

    students.forEach((student, index) => {
      const grade = getGrade(student.marks); // 🔥 always calculated

      const row = document.createElement("tr");
      row.innerHTML = `
        <td>${student.name}</td>
        <td>${student.age}</td>
        <td>${student.marks}</td>
        <td>
          <span class="badge ${grade.class}">
            ${grade.text}
          </span>
        </td>
        <td>
          <button class="delete" data-index="${index}">Delete</button>
        </td>
      `;

      table.appendChild(row);
    });

    total.textContent = students.length;
  }

  table.addEventListener("click", (e) => {
    if (e.target.classList.contains("delete")) {
      const index = e.target.dataset.index;
      students.splice(index, 1);
      saveAndRender();
    }
  });

  renderStudents();
});
