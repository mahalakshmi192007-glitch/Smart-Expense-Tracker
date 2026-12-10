
let transactions = JSON.parse(
    localStorage.getItem("transactions")
) || [];

const form = document.getElementById("transactionForm");
const description = document.getElementById("description");
const amount = document.getElementById("amount");
const type = document.getElementById("type");
const category = document.getElementById("category");

function saveData() {
    localStorage.setItem(
        "transactions",
        JSON.stringify(transactions)
    );
}

function updateDashboard() {
    let totalIncome = 0;
    let totalExpense = 0;

    transactions.forEach(item => {
        if (item.type === "income") {
            totalIncome += item.amount;
        } else {
            totalExpense += item.amount;
        }
    });

    let balance = totalIncome - totalExpense;

    document.getElementById("balance").textContent =
        "₹" + balance.toFixed(2);

    document.getElementById("income").textContent =
        "₹" + totalIncome.toFixed(2);

    document.getElementById("expense").textContent =
        "₹" + totalExpense.toFixed(2);
}

function displayTransactions() {
    const list = document.getElementById("transactionList");

    list.innerHTML = "";

    if (transactions.length === 0) {
        list.innerHTML = "<li>No transactions yet!</li>";
    }

    transactions.forEach(item => {
        const li = document.createElement("li");

        const info = document.createElement("div");
        info.className = "transaction-info";

        const title = document.createElement("strong");
        title.textContent = item.description;

        const details = document.createElement("small");
        details.textContent = item.category;

        info.appendChild(title);
        info.appendChild(details);

        const value = document.createElement("span");
        value.className = item.type === "income"
            ? "income-text"
            : "expense-text";

        value.textContent =
            (item.type === "income" ? "+₹" : "-₹") +
            item.amount.toFixed(2);

        const deleteButton = document.createElement("button");
        deleteButton.textContent = "Delete";
        deleteButton.className = "delete-btn";

        deleteButton.addEventListener("click", function () {
            deleteTransaction(item.id);
        });

        li.appendChild(info);
        li.appendChild(value);
        li.appendChild(deleteButton);

        list.appendChild(li);
    });
}

function deleteTransaction(id) {
    transactions = transactions.filter(
        item => item.id !== id
    );

    saveData();
    displayTransactions();
    updateDashboard();
}

form.addEventListener("submit", function(event) {
    event.preventDefault();

    const enteredAmount = Number(amount.value);

    if (!Number.isFinite(enteredAmount) || enteredAmount <= 0) {
        alert("Please enter a valid amount!");
        return;
    }

    const transaction = {
        id: Date.now() + Math.random(),
        description: description.value.trim(),
        amount: enteredAmount,
        type: type.value,
        category: category.value
    };

    if (!transaction.description) {
        alert("Please enter a description!");
        return;
    }

    transactions.push(transaction);

    saveData();
    displayTransactions();
    updateDashboard();

    form.reset();
});

displayTransactions();
updateDashboard();
