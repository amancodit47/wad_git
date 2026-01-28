document.getElementById("form").onsubmit = function (e) {
    e.preventDefault();

    // Collect input values directly
    const user = {
        name: document.getElementById("name").value,
        email: document.getElementById("email").value,
        phone: document.getElementById("phone").value
    };

    // Save to localStorage
    const users = JSON.parse(localStorage.getItem("users")) || [];
    users.push(user);
    localStorage.setItem("users", JSON.stringify(users));

    // Simulated AJAX (offline-safe)
    const xhr = new XMLHttpRequest();
    xhr.open("POST", "", true);
    xhr.onload = () => window.location.href = "list.html";
    xhr.send();
};
