function validateForm() {
    var username = document.getElementById("username").value.trim();
    var password = document.getElementById("password").value.trim();

    if (username === "") {
        alert("Username is mandatory.");
        return false;
    }

    if (password === "") {
        alert("Password is mandatory.");
        return false;
    }

    return true;
}