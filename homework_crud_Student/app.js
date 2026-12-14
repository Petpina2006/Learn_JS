// Array
let students = [
    { name: "Pina", age: 20, gender: "Male" },
    { name: "Dara", age: 21, gender: "Male" },
    { name: "Sokha", age: 19, gender: "Female" },
    { name: "Bopha", age: 22, gender: "Female" },
    { name: "Vichea", age: 20, gender: "Male" },
    { name: "Chantha", age: 21, gender: "Female" },
    { name: "Rith", age: 23, gender: "Male" },
    { name: "Sreymom", age: 19, gender: "Female" },
    { name: "Kosal", age: 22, gender: "Male" },
    { name: "Nary", age: 20, gender: "Female" }
];

// Display Students
let displayStudents = () => {
  let table = document.getElementById("studentTable");

  table.innerHTML = "";

  if (students.length === 0) {
    table.innerHTML = `
        <tr>
            <td colspan="5" class="text-center text-muted py-5">
                No students yet. Add one to get started.
            </td>
        </tr>
    `;
  } else {
    students.forEach((student, index) => {
      const initials = student.name.trim().split(/\s+/).map((w) => w[0]).join("").slice(0, 2).toUpperCase();
      const genderBadge =
        student.gender === "Female" ? "text-bg-danger" : "text-bg-info";
      table.innerHTML += `
                <tr>
                    <td class="text-center">${index + 1}</td>
                    <td><div class="d-flex align-items-center gap-2"><span class="avatar">${initials}</span><span>${student.name}</span></div></td>
                    <td class="text-center">${student.age}</td>
                    <td class="text-center"><span class="badge ${genderBadge} gender-badge">${student.gender}</span></td>
                    <td class="text-center">
                        <button class="btn btn-sm btn-warning me-1" onclick="editStudent(${index})">Edit</button>
                        <button class="btn btn-sm btn-danger" onclick="deleteStudent(${index})">Delete</button>
                    </td>
                </tr>
            `;
    });
  }

  const pill = document.getElementById("countPill");
  if (pill)
    pill.textContent =
      students.length + (students.length === 1 ? " student" : " students");
};

// Add and Update Student
let saveStudent = () => {
  let name = document.getElementById("name").value.trim();
  let age = document.getElementById("age").value;
  let gender = document.getElementById("gender").value;

  if (name === "" || age === "" || gender === "") {
    alert("Please fill all fields!");
  } else if (Number(age) <= 0) {
    alert("Age must be greater than 0!");
  } else {
    let student = { name, age, gender };

    let index = document.getElementById("editIndex").value;

    if (index === "") {
      students.push(student);

      alert("Student added successfully!");
    } else {
      students[index] = student;

      alert("Student updated successfully!");
    }

    clearForm();
    displayStudents();
  }
};

// Edit Student
let editStudent = (index) => {
  let student = students[index];

  document.getElementById("name").value = student.name;
  document.getElementById("age").value = student.age;
  document.getElementById("gender").value = student.gender;

  document.getElementById("editIndex").value = index;

  document.getElementById("addBtn").innerText = "Update Student";
};

// Delete Student
let deleteStudent = (index) => {
  let confirmDelete = confirm("Are you sure you want to delete?");

  if (confirmDelete) {
    students.splice(index, 1);

    alert("Student deleted successfully!");

    displayStudents();
    clearForm();
  }
};

// Clear Form
let clearForm = () => {
  document.getElementById("name").value = "";
  document.getElementById("age").value = "";
  document.getElementById("gender").value = "";

  document.getElementById("editIndex").value = "";

  document.getElementById("addBtn").innerText = "Add Student";
};

// Initial Display
displayStudents();
