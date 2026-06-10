function validateForm() {

    let fname = document.getElementById("fname").value.trim();
    let lname = document.getElementById("lname").value.trim();

    let day = document.getElementById("day").value;
    let month = document.getElementById("month").value;
    let year = document.getElementById("year").value;

    let father = document.getElementById("father").value.trim();
    let mother = document.getElementById("mother").value.trim();

    let nationality = document.getElementById("nationality").value;

    let gender = document.querySelector('input[name="gender"]:checked');

    if (fname == "") {
        alert("First Name is mandatory");
        return false;
    }
    else if (fname.length > 50) {
        alert("First Name cannot exceed 50 characters");
        return false;
    }
    else if (lname == "") {
        alert("Last Name is mandatory");
        return false;
    }
    else if (lname.length > 50) {
        alert("Last Name cannot exceed 50 characters");
        return false;
    }
    else if (day == "" || month == "" || year == "") {
        alert("Date of Birth is mandatory");
        return false;
    }
    else if (father.length > 50) {
        alert("Father Name cannot exceed 50 characters");
        return false;
    }
    else if (mother.length > 50) {
        alert("Mother Name cannot exceed 50 characters");
        return false;
    }
    else if (!gender) {
        alert("Please select Gender");
        return false;
    }
    else if (nationality == "") {
        alert("Please select Nationality");
        return false;
    }

    alert("Form Submitted Successfully");
    return true;
}