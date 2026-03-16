import { formatCurrency } from "../utils.js";

const expenseListElement = document.getElementById("expense-list");

export function renderExpenseList(expenses, handlers) {
  const { onEdit, onDelete } = handlers;

  if (!expenses.length) {
    expenseListElement.innerHTML = `
      <li>
        <p class="empty-text">표시할 지출 내역이 없습니다.</p>
      </li>
    `;
    return;
  }

  expenseListElement.innerHTML = expenses
    .map((expense) => {
      const { id, category, description, amount, date } = expense;

      return `
        <li class="expense-item" data-id="${id}">
          <div class="expense-top">
            <div>
              <span class="expense-category">${category}</span>
              <p class="expense-description">${description}</p>
              <span class="expense-date">${date}</span>
            </div>
            <strong class="expense-amount">${formatCurrency(amount)}</strong>
          </div>

          <div class="expense-actions">
            <button type="button" class="btn btn-secondary edit-button" data-id="${id}">
              수정
            </button>
            <button type="button" class="btn btn-danger delete-button" data-id="${id}">
              삭제
            </button>
          </div>
        </li>
      `;
    })
    .join("");

  const editButtons = document.querySelectorAll(".edit-button");
  const deleteButtons = document.querySelectorAll(".delete-button");

  editButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const id = Number(button.dataset.id);
      onEdit(id);
    });
  });

  deleteButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const id = Number(button.dataset.id);
      onDelete(id);
    });
  });
}
