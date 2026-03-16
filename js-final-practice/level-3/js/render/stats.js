import { formatCurrency } from "../utils.js";

const totalExpenseElement = document.getElementById("total-expense");
const averageExpenseElement = document.getElementById("average-expense");
const expenseCountElement = document.getElementById("expense-count");
const categorySummaryElement = document.getElementById("category-summary");

export function renderStats(stats) {
  const {
    totalAmount = 0,
    averageAmount = 0,
    count = 0,
    categoryTotals = {},
  } = stats ?? {};

  totalExpenseElement.textContent = formatCurrency(totalAmount);
  averageExpenseElement.textContent = formatCurrency(averageAmount);
  expenseCountElement.textContent = `${count}건`;

  const categoryEntries = Object.entries(categoryTotals);

  if (categoryEntries.length === 0) {
    categorySummaryElement.innerHTML = `<li>데이터가 없습니다.</li>`;
    return;
  }

  categorySummaryElement.innerHTML = categoryEntries
    .map(([category, amount]) => {
      return `
        <li>
          <span>${category}</span>
          <strong>${formatCurrency(amount)}</strong>
        </li>
      `;
    })
    .join("");
}
