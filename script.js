function validateForm() {

    let fname = document.getElementById("fname").value.trim();
    let lname = document.getElementById("lname").value.trim();
    let day = document.getElementById("day").value;
    let month = document.getElementById("month").value;
    let year = document.getElementById("year").value;
    let father = document.getElementById("father").value.trim();
    let mother = document.getElementById("mother").value.trim();
    let nationality = document.getElementById("nationality").value;

    let email = document.getElementById("email").value.trim();
    let mobile = document.getElementById("mobile").value.trim();
    let alternate = document.getElementById("alternate").value.trim();

    let course1 = document.getElementById("course1").value.trim();
    let spec1 = document.getElementById("spec1").value.trim();
    let grade1 = document.getElementById("grade1").value.trim();

    let company1 = document.getElementById("company1").value.trim();
    let position1 = document.getElementById("position1").value.trim();

    let aadhar = document.getElementById("aadhar").value.trim();
    let pan = document.getElementById("pan").value.trim();
    let passport = document.getElementById("passport").value.trim();
    let pf = document.getElementById("pf").value.trim();

    let techtest = document.getElementById("techtest").value.trim();
    let interviewer = document.getElementById("interviewer").value.trim();

    let gender = document.querySelector('input[name="gender"]:checked');

    let emailRegex =
    /^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/;

    if (fname == "") {
        alert("First Name is mandatory");
        return false;
    }
    else if (lname == "") {
        alert("Last Name is mandatory");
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
    else if (email == "") {
        alert("Email is required");
        return false;
    }
    else if (!emailRegex.test(email)) {
        alert("Invalid Email Address");
        return false;
    }
    else if (mobile == "") {
        alert("Mobile Number is mandatory");
        return false;
    }
    else if (course1.length > 20) {
        alert("Course cannot exceed 20 characters");
        return false;
    }
    else if (spec1.length > 20) {
        alert("Specialization cannot exceed 20 characters");
        return false;
    }
    else if (grade1.length > 20) {
        alert("Grade cannot exceed 20 characters");
        return false;
    }
    else if (company1.length > 30) {
        alert("Company cannot exceed 30 characters");
        return false;
    }
    else if (position1.length > 20) {
        alert("Position cannot exceed 20 characters");
        return false;
    }
    else if (aadhar == "") {
        alert("Aadhar Number is mandatory");
        return false;
    }
    else if (aadhar.length > 16) {
        alert("Aadhar Number cannot exceed 16 characters");
        return false;
    }
    else if (pan.length > 10) {
        alert("PAN cannot exceed 10 characters");
        return false;
    }
    else if (passport.length > 8) {
        alert("Passport Number cannot exceed 8 characters");
        return false;
    }
    else if (pf.length > 20) {
        alert("PF Account Number cannot exceed 20 characters");
        return false;
    }
    else if (techtest.length > 30) {
        alert("Technical Test Result cannot exceed 30 characters");
        return false;
    }
    else if (interviewer.length > 30) {
        alert("Interviewer Name cannot exceed 30 characters");
        return false;
    }

    alert("Form Submitted Successfully");
    return true;
}