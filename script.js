// =========================================
// EMPLOYEE EXPENSE MANAGEMENT SYSTEM
// SCRIPT.JS
// =========================================


// Get HTML elements
const expenseForm = document.getElementById("expenseForm");
const expenseTable = document.getElementById("expenseTable");
const searchExpense = document.getElementById("searchExpense");

const totalExpenses = document.getElementById("totalExpenses");
const pendingClaims = document.getElementById("pendingClaims");
const approvedClaims = document.getElementById("approvedClaims");
const rejectedClaims = document.getElementById("rejectedClaims");


// =========================================
// UPDATE DASHBOARD
// =========================================

function updateDashboard() {

    const rows = expenseTable.querySelectorAll("tr");

    let total = 0;
    let pending = 0;
    let approved = 0;
    let rejected = 0;

    rows.forEach(function(row) {

        const cells = row.querySelectorAll("td");

        if (cells.length === 0) {
            return;
        }

        // Get amount
        const amountText = cells[3].textContent;

        const amount = parseFloat(
            amountText.replace(/[₹,]/g, "")
        );

        if (!isNaN(amount)) {
            total += amount;
        }


        // Get status
        const status = cells[6].textContent
            .trim()
            .toLowerCase();

        if (status === "pending") {
            pending++;
        }

        if (status === "approved") {
            approved++;
        }

        if (status === "rejected") {
            rejected++;
        }

    });


    // Display dashboard values

    totalExpenses.textContent =
        "₹" + total.toLocaleString("en-IN");

    pendingClaims.textContent = pending;

    approvedClaims.textContent = approved;

    rejectedClaims.textContent = rejected;
}


// =========================================
// SUBMIT EXPENSE CLAIM
// =========================================

expenseForm.addEventListener("submit", function(event) {

    event.preventDefault();


    // Get form values

    const employeeName =
        document.getElementById("employeeName").value.trim();

    const employeeId =
        document.getElementById("employeeId").value.trim();

    const category =
        document.getElementById("expenseCategory").value;

    const amount =
        document.getElementById("expenseAmount").value;

    const date =
        document.getElementById("expenseDate").value;

    const description =
        document.getElementById("description").value.trim();


    // Validate amount

    if (amount <= 0) {

        alert("Please enter a valid expense amount.");

        return;
    }


    // Create new table row

    const newRow = document.createElement("tr");


    newRow.innerHTML = `

        <td>${employeeName}</td>

        <td>${employeeId}</td>

        <td>${category}</td>

        <td>₹${Number(amount).toLocaleString("en-IN")}</td>

        <td>${date}</td>

        <td>${description}</td>

        <td class="pending">
            Pending
        </td>

    `;


    // Add row to table

    expenseTable.appendChild(newRow);


    // Show success message

    alert(
        "Expense claim submitted successfully!\n\n" +
        "Status: Pending"
    );


    // Clear form

    expenseForm.reset();


    // Update dashboard

    updateDashboard();

});


// =========================================
// SEARCH EXPENSE CLAIMS
// =========================================

searchExpense.addEventListener("input", function() {

    const searchValue =
        searchExpense.value.toLowerCase().trim();

    const rows =
        expenseTable.querySelectorAll("tr");


    rows.forEach(function(row) {

        const employeeName =
            row.querySelector("td");

        if (!employeeName) {
            return;
        }


        const name =
            employeeName.textContent.toLowerCase();


        if (name.includes(searchValue)) {

            row.style.display = "";

        } else {

            row.style.display = "none";

        }

    });

});


// =========================================
// INITIAL DASHBOARD
// =========================================

updateDashboard();


// =========================================
// CONSOLE MESSAGE
// =========================================

console.log(
    "ExpensePro Employee Expense Management System loaded successfully."
);