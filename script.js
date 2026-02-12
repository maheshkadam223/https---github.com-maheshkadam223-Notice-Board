/* ===== GLOBAL DATA ===== */
let users = JSON.parse(localStorage.getItem("users")) || [];
let notices = JSON.parse(localStorage.getItem("notices")) || [];
let editId = null;

/* ===== REGISTER ===== */
function register() {
  let username = document.getElementById("regUser").value.trim();
  let password = document.getElementById("regPass").value.trim();
  let role = document.getElementById("role").value;

  if (!username || !password) {
    alert("Fill all fields");
    return;
  }

  if (users.find(u => u.username === username)) {
    alert("Username already exists");
    return;
  }

  users.push({ username, password, role });
  localStorage.setItem("users", JSON.stringify(users));

  alert("Registration Successful");
  location.href = "index.html";
}

/* ===== LOGIN ===== */
function login() {
  let username = document.getElementById("loginUser").value;
  let password = document.getElementById("loginPass").value;

  let user = users.find(
    u => u.username === username && u.password === password
  );

  if (!user) {
    alert("Invalid Login");
    return;
  }

  localStorage.setItem("loggedUser", JSON.stringify(user));
  location.href = user.role === "admin" ? "admin.html" : "user.html";
}

/* ===== PAGE PROTECTION ===== */
(function protectPages() {
  let user = JSON.parse(localStorage.getItem("loggedUser"));
  let page = location.pathname;

  if (!user && (page.includes("admin") || page.includes("user"))) {
    location.href = "index.html";
  }

  if (user && user.role !== "admin" && page.includes("admin")) {
    alert("Access denied");
    location.href = "user.html";
  }
})();

/* ===== LOGOUT ===== */
function logout() {
  localStorage.removeItem("loggedUser");
  location.href = "index.html";
}

/* ===== SAVE ===== */
function saveNotices() {
  localStorage.setItem("notices", JSON.stringify(notices));
}

/* ===== CREATE / UPDATE ===== */
function addNotice() {
  let t = document.getElementById("title").value.trim();
  let m = document.getElementById("message").value.trim();
  let c = document.getElementById("category").value;

  if (!t || !m) {
    alert("Fill all fields");
    return;
  }

  if (editId) {
    notices = notices.map(n =>
      n.id === editId ? { ...n, title: t, message: m, category: c } : n
    );
    editId = null;
    document.getElementById("addBtn").innerText = "Add Notice";
  } else {
    notices.push({
      id: Date.now(),
      title: t,
      message: m,
      category: c,
      date: new Date().toLocaleDateString()
    });
  }

  saveNotices();
  clearForm();
  displayNotices();
}

/* ===== READ ===== */
function displayNotices() {
  let list = document.getElementById("noticeList");
  if (!list) return;

  list.innerHTML = "";
  let user = JSON.parse(localStorage.getItem("loggedUser"));

  notices.forEach(n => {
    list.innerHTML += `
      <div class="notice">
        ${
          user?.role === "admin"
            ? `<button class="edit-btn" onclick="editNotice(${n.id})">Edit</button>
               <button class="delete-btn" onclick="deleteNotice(${n.id})">Delete</button>`
            : ""
        }
        <h3>${n.title}</h3>
        <p>${n.message}</p>
        <small>${n.category} | ${n.date}</small>
      </div>
    `;
  });
}

/* ===== EDIT ===== */
function editNotice(id) {
  let n = notices.find(n => n.id === id);
  if (!n) return;

  document.getElementById("title").value = n.title;
  document.getElementById("message").value = n.message;
  document.getElementById("category").value = n.category;

  editId = id;
  document.getElementById("addBtn").innerText = "Update Notice";
}

/* ===== DELETE ===== */
function deleteNotice(id) {
  if (!confirm("Delete this notice?")) return;

  notices = notices.filter(n => n.id !== id);
  saveNotices();
  displayNotices();
}

/* ===== CLEAR ===== */
function clearForm() {
  document.getElementById("title").value = "";
  document.getElementById("message").value = "";
}

/* ===== AUTO LOAD ===== */
displayNotices();
