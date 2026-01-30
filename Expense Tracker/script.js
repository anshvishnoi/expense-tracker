const user = localStorage.getItem("expenseUser");
if (!user) window.location.href = "login.html";
document.getElementById("user").innerText = user;

let expenses = JSON.parse(localStorage.getItem("expenses")) || [];
let chart;

function addExpense() {
  const title = document.getElementById("title").value;
  const amount = document.getElementById("amount").value;
  const date = document.getElementById("date").value;

  if (!title || !amount || !date) {
    alert("Fill all fields");
    return;
  }

  expenses.push({ title, amount: Number(amount), date });
  localStorage.setItem("expenses", JSON.stringify(expenses));

  document.getElementById("title").value = "";
  document.getElementById("amount").value = "";
  document.getElementById("date").value = "";

  displayExpenses();
}

function displayExpenses(data = expenses) {
  const list = document.getElementById("list");
  list.innerHTML = "";
  let total = 0;

  data.forEach((e, i) => {
    total += e.amount;
    list.innerHTML += `
      <li>
        <div>
          <strong>${e.title}</strong><br>
          ₹${e.amount} | ${new Date(e.date).toDateString()}
        </div>
        <button onclick="deleteExpense(${i})">X</button>
      </li>
    `;
  });

  document.getElementById("total").innerText = total;
  generateChart(data);
}

function deleteExpense(index) {
  expenses.splice(index, 1);
  localStorage.setItem("expenses", JSON.stringify(expenses));
  displayExpenses();
}

function filterByDate() {
  const from = new Date(document.getElementById("fromDate").value);
  const to = new Date(document.getElementById("toDate").value);

  const filtered = expenses.filter(e => {
    const d = new Date(e.date);
    return d >= from && d <= to;
  });

  displayExpenses(filtered);
}

function resetFilter() {
  document.getElementById("fromDate").value = "";
  document.getElementById("toDate").value = "";
  displayExpenses();
}

function generateChart(data = expenses) {
  const monthly = {};

  data.forEach(e => {
    const m = new Date(e.date).toLocaleString("default", {
      month: "short",
      year: "numeric"
    });
    monthly[m] = (monthly[m] || 0) + e.amount;
  });

  if (chart) chart.destroy();

  chart = new Chart(document.getElementById("expenseChart"), {
    type: "bar",
    data: {
      labels: Object.keys(monthly),
      datasets: [{
        label: "Expenses ₹",
        data: Object.values(monthly),
        backgroundColor: "#667eea"
      }]
    }
  });
}

function logout() {
  localStorage.removeItem("expenseUser");
  window.location.href = "login.html";
}

displayExpenses();