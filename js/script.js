// ========== EMPLOYEE PAGE ==========
const employees = [
    { emp_id: 1, name: "Prateek Gupta", dob: "17-05-1996", gender: "Male", phone: "7249884634", email: "prateek@gamil.com", department: "IT", designation: "Software Engineer" },
    { emp_id: 2, name: "Aditi Sharma", dob: "25-09-1995", gender: "Female", phone: "9857412563", email: "aditi@gmail.com", department: "HR", designation: "HR Manager" },
    { emp_id: 3, name: "Rohan Verma", dob: "01-01-1996", gender: "Male", phone: "8974845126", email: "rohan@gmail.com", department: "Finance", designation: "Accountant" }
];

function loadEmployees() {
    const tableBody = document.getElementById("employeeTableBody");
    if (!tableBody) return; // Only run on employee page
    tableBody.innerHTML = "";

    employees.forEach(emp => {
        const row = document.createElement("tr");
        row.innerHTML = `
            <td>${emp.emp_id}</td>
            <td>${emp.name}</td>
            <td>${emp.dob}</td>
            <td>${emp.gender}</td>
            <td>${emp.phone}</td>
            <td>${emp.email}</td>
            <td>${emp.department}</td>
            <td>${emp.designation}</td>
            <td><button onclick="viewAppraisals(${emp.emp_id})">View</button></td>
        `;
        tableBody.appendChild(row);
    });
}

function viewAppraisals(empId) {
    window.location.href = `appraisal.html?emp_id=${empId}`;
}

// ========== APPRAISAL PAGE ==========
const appraisals = [
    { appraisal_id: 101, emp_id: 1, appraisal_date: "2025-01-15", overall_rating: "4.5", remarks: "Excellent" },
    { appraisal_id: 102, emp_id: 1, appraisal_date: "2025-07-10", overall_rating: "4.2", remarks: "Very Good" },
    { appraisal_id: 103, emp_id: 2, appraisal_date: "2025-02-05", overall_rating: "3.8", remarks: "Good" },
    { appraisal_id: 104, emp_id: 3, appraisal_date: "2025-03-22", overall_rating: "4.0", remarks: "Consistent" }
];

function loadAppraisals() {
    const tableBody = document.getElementById("appraisalTableBody");
    if (!tableBody) return; // Only run on appraisal page

    const urlParams = new URLSearchParams(window.location.search);
    const empId = parseInt(urlParams.get("emp_id"));

    const filtered = empId ? appraisals.filter(a => a.emp_id === empId) : appraisals;

    tableBody.innerHTML = "";
    filtered.forEach(app => {
        const row = document.createElement("tr");
        row.innerHTML = `
            <td>${app.appraisal_id}</td>
            <td>${app.emp_id}</td>
            <td>${app.appraisal_date}</td>
            <td>${app.overall_rating}</td>
            <td>${app.remarks}</td>
        `;
        tableBody.appendChild(row);
    });
}

// Load respective data when page opens
window.onload = function () {
    loadEmployees();
    loadAppraisals();
};

// user-welcome
const userNameShow = document.getElementById("userName");

if (userNameShow) {
    const storedName = localStorage.getItem("name");
    const isLoggedIn = localStorage.getItem("isLoggedIn");

    if (isLoggedIn === null || isLoggedIn === "false") {
        userNameShow.innerHTML = "Hello Guest";
    } else {
        userNameShow.innerHTML = "Hello " + storedName;
    }
}



// sign-up

function onSubmit() {
    var name = document.getElementById("name").value;
    var email = document.getElementById("email").value;
    var password = document.getElementById("password").value;

    if (name === "" || email === "" || password === "") {
        alert("All fields are required!");
        return;
    }
    localStorage.setItem("name", name);
    localStorage.setItem("email", email);
    localStorage.setItem("password", password);
    alert("Form submitted");

}

// Login Button
document.addEventListener("DOMContentLoaded", function () {
    const signInOutBtn = document.getElementById("signInOutBtn");
    if (!signInOutBtn) return; // stop if button not on page

    const isLoggedIn = localStorage.getItem("isLoggedIn") === "true";

    // Update button text
    if (isLoggedIn) {
        signInOutBtn.textContent = "Logout";
        signInOutBtn.parentElement.classList.add("btn-danger");
        signInOutBtn.parentElement.classList.remove("btn-success");
    } else {
        signInOutBtn.textContent = "Login";
        signInOutBtn.parentElement.classList.add("btn-success");
        signInOutBtn.parentElement.classList.remove("btn-danger");
    }

    // Button click event
    signInOutBtn.addEventListener("click", function (e) {
        e.preventDefault();

        if (isLoggedIn) {
            // Logout
            localStorage.setItem("isLoggedIn", "false");
            alert("You have been logged out.");
            window.location.href = "index.html";
        } else {
            // Go to login page
            window.location.href = "login.html";
        }
    });
});



