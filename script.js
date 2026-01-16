let students = JSON.parse(localStorage.getItem("students")) || [];

function displayStudents(data = students) {
  const list = document.getElementById("studentList");
  list.innerHTML = "";

  data.forEach((student, index) => {
    list.innerHTML += `
      <li>
        ${student.name} | ${student.age} | ${student.course}
        <button onclick="deleteStudent(${index})">X</button>
      </li>
    `;
  });
}

function addStudent() {
  const name = document.getElementById("name").value;
  const age = document.getElementById("age").value;
  const course = document.getElementById("course").value;

  if (!name || !age || !course) {
    alert("All fields required");
    return;
  }

  students.push({ name, age, course });
  localStorage.setItem("students", JSON.stringify(students));
  displayStudents();
}

function deleteStudent(index) {
  students.splice(index, 1);
  localStorage.setItem("students", JSON.stringify(students));
  displayStudents();
}

function searchStudent() {
  const value = document.getElementById("search").value.toLowerCase();
  const filtered = students.filter(s =>
    s.name.toLowerCase().includes(value)
  );
  displayStudents(filtered);
}

displayStudents();
