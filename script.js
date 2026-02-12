let users = JSON.parse(localStorage.getItem("users")) || [];
let notices = JSON.parse(localStorage.getItem("notices")) || [];
let editId = null;

/* REGISTER */
function register() {
  users.push({
    username: regUser.value,
    password: regPass.value,
    role: role.value
  });
  localStorage.setItem("users", JSON.stringify(users));
  alert("Registered Successfully");
  location.href = "login.html";
}

/* LOGIN */
function login() {
  let user = users.find(
    u => u.username === loginUser.value && u.password === loginPass.value
  );
  if (!user) return alert("Invalid Login");
  localStorage.setItem("loggedUser", JSON.stringify(user));
  location.href = user.role === "admin" ? "admin.html" : "user.html";
}

/* LOGOUT */
function logout() {
  localStorage.removeItem("loggedUser");
  location.href = "login.html";
}

/* SAVE */
function saveNotices() {
  localStorage.setItem("notices", JSON.stringify(notices));
}

/* CREATE + UPDATE */
function addNotice() {
  let t = title.value, m = message.value, c = category.value;
  if (!t || !m) return alert("Fill all fields");

  if (editId) {
    notices = notices.map(n =>
      n.id === editId ? { ...n, title: t, message: m, category: c } : n
    );
    editId = null;
    addBtn.innerText = "Add Notice";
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

/* EDIT */
function editNotice(id) {
  let n = notices.find(n => n.id === id);
  title.value = n.title;
  message.value = n.message;
  category.value = n.category;
  editId = id;
  addBtn.innerText = "Update Notice";
}

/* DELETE */
function deleteNotice(id) {
  if (!confirm("Delete Notice?")) return;
  notices = notices.filter(n => n.id !== id);
  saveNotices();
  displayNotices();
}

/* DISPLAY */
function displayNotices() {
  let list = document.getElementById("noticeList");
  if (!list) return;
  list.innerHTML = "";

  let user = JSON.parse(localStorage.getItem("loggedUser"));

  notices.forEach(n => {
    list.innerHTML += `
      <div class="notice">
        ${user?.role === "admin" ? `
          <button class="delete-btn" onclick="deleteNotice(${n.id})">X</button>
          <button class="edit-btn" onclick="editNotice(${n.id})">Edit</button>
        ` : ""}
        <h3>${n.title}</h3>
        <p>${n.message}</p>
        <small>${n.category} | ${n.date}</small>
      </div>`;
  });
}

/* CLEAR */
function clearForm() {
  title.value = "";
  message.value = "";
}

displayNotices();
