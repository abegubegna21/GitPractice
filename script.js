const form = document.getElementById("clubForm");
const tableBody = document.querySelector("#membersTable tbody");
const message = document.getElementById("message");

form.addEventListener("submit", function (e) {
  e.preventDefault();

  const fullName = document.getElementById("fullName").value.trim();
  const studentId = document.getElementById("studentId").value.trim().toUpperCase();
  const department = document.getElementById("department").value.trim();
  const year = document.getElementById("year").value;
  const gender = document.getElementById("gender").value;
  const clubName = document.getElementById("clubName").value;
  const email = document.getElementById("email").value.trim();
  const phone = document.getElementById("phone").value.trim();
  const reason = document.getElementById("reason").value.trim();

  if (!fullName || !studentId || !department || !year || !gender || !clubName || !email || !phone || !reason) {
    showMessage("Please fill in all required fields.", "error");
    return;
  }

  if (!/^DBU\d{3,}$/.test(studentId)) {
    showMessage("Invalid Student ID format. Use format like DBU004.", "error");
    return;
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    showMessage("Please enter a valid email address.", "error");
    return;
  }

  const existingIds = Array.from(tableBody.rows).map(row => row.cells[1].textContent.trim().toUpperCase());
  if (existingIds.includes(studentId)) {
    showMessage("This Student ID is already registered.", "error");
    return;
  }

  const row = tableBody.insertRow();
  row.insertCell(0).textContent = tableBody.rows.length;
  row.insertCell(1).textContent = studentId;
  row.insertCell(2).textContent = fullName;
  row.insertCell(3).textContent = department;
  row.insertCell(4).textContent = clubName;

  showMessage("Registration successful!", "success");
  form.reset();
});

function showMessage(text, type) {
  message.textContent = text;
  message.className = type;
}
