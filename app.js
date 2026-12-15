const form = document.getElementById("submitForm");
const list = document.getElementById("submissionList");

function loadSubmissions() {
  const data = JSON.parse(localStorage.getItem("submissions") || "[]");
  list.innerHTML = "";
  data.forEach((item) => {
    const li = document.createElement("li");
    li.innerHTML = `
      <strong>${item.taskTitle}</strong> — ${item.studentName} (${item.studentId})<br/>
      <a href="${item.workLink}" target="_blank" rel="noopener noreferrer">เปิดลิงก์งาน</a>
      <small> | ส่งเมื่อ: ${item.submittedAt}</small>
    `;
    list.appendChild(li);
  });
}

form.addEventListener("submit", (e) => {
  e.preventDefault();
  const data = JSON.parse(localStorage.getItem("submissions") || "[]");
  data.unshift({
    studentName: document.getElementById("studentName").value.trim(),
    studentId: document.getElementById("studentId").value.trim(),
    taskTitle: document.getElementById("taskTitle").value.trim(),
    workLink: document.getElementById("workLink").value.trim(),
    submittedAt: new Date().toLocaleString("th-TH")
  });
  localStorage.setItem("submissions", JSON.stringify(data));
  form.reset();
  loadSubmissions();
});

loadSubmissions();
