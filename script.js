let expenses = [];

// Load saved data
window.onload = function () {
    let savedExpenses = localStorage.getItem("expenses");

    if (savedExpenses) {
        expenses = JSON.parse(savedExpenses);
        showExpenses();
    }
};

function addExpense() {
    let amount = document.getElementById("amount").value;
    let description = document.getElementById("description").value;
    let category = document.getElementById("category").value;

    if (amount === "" || description === "") {
        alert("Enter all fields");
        return;
    }

    let expense = {
        amount: amount,
        description: description,
        category: category
    };

    expenses.push(expense);

    localStorage.setItem("expenses", JSON.stringify(expenses));

    showExpenses();

    document.getElementById("amount").value = "";
    document.getElementById("description").value = "";
}

function showExpenses() {
    let list = document.getElementById("expenseList");
    list.innerHTML = "";

    for (let i = 0; i < expenses.length; i++) {
        let li = document.createElement("li");

        li.innerHTML =
            expenses[i].amount + " - " +
            expenses[i].category + " - " +
            expenses[i].description +
            ` <button onclick="deleteExpense(${i})">Delete Expense</button>
              <button onclick="editExpense(${i})">Edit Expense</button>`;

        list.appendChild(li);
    }
}

function deleteExpense(index) {
    expenses.splice(index, 1);

    localStorage.setItem("expenses", JSON.stringify(expenses));

    showExpenses();
}

function editExpense(index) {
    document.getElementById("amount").value = expenses[index].amount;
    document.getElementById("description").value = expenses[index].description;
    document.getElementById("category").value = expenses[index].category;

    expenses.splice(index, 1);

    localStorage.setItem("expenses", JSON.stringify(expenses));

    showExpenses();
}