
function register() {
    const username = document.getElementById("username").value;
    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;

    let users = getUsers();

    if (users.find(u => u.email === email)) {
        alert("User already exists!");
        return;
    }

    users.push({ username, email, password });
    saveUsers(users);

    alert("Registered successfully!");
    window.location.href = "index.html";
}


function login() {
    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;

    let users = getUsers();

    const user = users.find(u => u.email === email && u.password === password);

    if (!user) {
        alert("Invalid credentials!");
        return;
    }

    localStorage.setItem("isLoggedIn", true);
    localStorage.setItem("currentUser", email);

    window.location.href = "dashboard.html";
}


function logout() {
    localStorage.removeItem("isLoggedIn");
    window.location.href = "index.html";
}