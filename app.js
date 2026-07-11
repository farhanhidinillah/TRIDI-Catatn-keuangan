const STORAGE_KEY = "tridi-transactions";

const form = document.getElementById("transactionForm");
const descriptionInput = document.getElementById("description");
const amountInput = document.getElementById("amount");
const typeInput = document.getElementById("type");
const dateInput = document.getElementById("date");
const list = document.getElementById("transactionList");
const emptyState = document.getElementById("emptyState");

const totalIncomeEl = document.getElementById("totalIncome");
const totalExpenseEl = document.getElementById("totalExpense");
const balanceEl = document.getElementById("balance");

let transactions = loadTransactions();

document.getElementById("year").textContent = new Date().getFullYear();
dateInput.valueAsDate = new Date();

function loadTransactions() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
  } catch {
    return [];
  }
}

function saveTransactions() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(transactions));
}

function formatRupiah(value) {
  return "Rp " + value.toLocaleString("id-ID");
}

function render() {
  list.innerHTML = "";

  if (transactions.length === 0) {
    emptyState.style.display = "block";
  } else {
    emptyState.style.display = "none";
  }

  const sorted = [...transactions].sort((a, b) => new Date(b.date) - new Date(a.date));

  sorted.forEach((tx) => {
    const li = document.createElement("li");

    const info = document.createElement("div");
    info.className = "info";
    info.innerHTML = `<strong>${escapeHtml(tx.description)}</strong><small>${tx.date}</small>`;

    const amount = document.createElement("span");
    amount.className = tx.type === "income" ? "amount-income" : "amount-expense";
    amount.textContent = (tx.type === "income" ? "+" : "-") + formatRupiah(tx.amount);

    const delBtn = document.createElement("button");
    delBtn.className = "delete-btn";
    delBtn.textContent = "\u2715";
    delBtn.onclick = () => deleteTransaction(tx.id);

    const right = document.createElement("div");
    right.style.display = "flex";
    right.style.alignItems = "center";
    right.style.gap = "0.75rem";
    right.appendChild(amount);
    right.appendChild(delBtn);

    li.appendChild(info);
    li.appendChild(right);
    list.appendChild(li);
  });

  updateSummary();
}

function updateSummary() {
  const income = transactions
    .filter((t) => t.type === "income")
    .reduce((sum, t) => sum + t.amount, 0);
  const expense = transactions
    .filter((t) => t.type === "expense")
    .reduce((sum, t) => sum + t.amount, 0);

  totalIncomeEl.textContent = formatRupiah(income);
  totalExpenseEl.textContent = formatRupiah(expense);
  balanceEl.textContent = formatRupiah(income - expense);
}

function deleteTransaction(id) {
  transactions = transactions.filter((t) => t.id !== id);
  saveTransactions();
  render();
}

function escapeHtml(str) {
  const div = document.createElement("div");
  div.textContent = str;
  return div.innerHTML;
}

form.addEventListener("submit", (e) => {
  e.preventDefault();

  const transaction = {
    id: Date.now().toString(),
    description: descriptionInput.value.trim(),
    amount: Math.abs(parseFloat(amountInput.value)),
    type: typeInput.value,
    date: dateInput.value,
  };

  if (!transaction.description || isNaN(transaction.amount)) return;

  transactions.push(transaction);
  saveTransactions();
  render();

  form.reset();
  dateInput.valueAsDate = new Date();
  descriptionInput.focus();
});

render();
