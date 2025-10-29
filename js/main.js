function DataValidation() {
    var userName = document.getElementById("user").value.trim();
    var email = document.getElementById("email").value.trim();
    var password = document.getElementById("password").value;
    var confirm = document.getElementById("confirmPassword").value;
    var result = document.getElementById("result");

    result.className = "alert alert-danger text-center";

    if (!userName || !email || !password || !confirm) {
        result.innerHTML = "Fields cannot be empty!";
        return false;
    }

    else if (userName.length < 3 || userName.length > 15) {
        result.innerHTML = "User name must be between 3 and 15 characters!";
        return false;
    }

    else if (email.indexOf("@") === -1 || email.indexOf(".") === -1) {
        result.innerHTML = "Enter a valid email!";
        return false;
    }

    else if (password !== confirm) {
        result.innerHTML = "Passwords do not match!";
        return false;
    }

    else {
        result.className = "alert alert-success text-center";
        result.innerHTML = "Form submitted successfully!";
        return true;
    }
}
