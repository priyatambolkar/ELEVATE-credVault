const adminForm = document.getElementById("adminForm");

adminForm.addEventListener("submit",function(event){
    event.preventDefault();

    const username = document.getElementById("username").value.trim();
    const password = document.getElementById("password").value;
    const result = document.getElementById("adminResult");

    if (username === "admin" && password === "admin") {
        sessionStorage.setItem("credVaultAdmin", "true");
        result.className = "result-success";
        result.textContent = "Login Successful";
        window.location.href = "admin-application.html";
    } else {
        result.className = "result-error";
        result.textContent = "Invalid username or password";
    }
});