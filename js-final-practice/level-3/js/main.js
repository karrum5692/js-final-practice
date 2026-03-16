import {
  getExpenses,
  createExpense,
  updateExpense,
  deleteExpense,
} from "./api.js";
import {
  calculateStats,
  filterExpenses,
  getUniqueCategories,
  sortExpenses,
} from "./utils.js";
import { renderExpenseList } from "./render/list.js";
import { renderStats } from "./render/stats.js";
import { showMessage } from "./render/ui.js";

const form = document.getElementById("expense-form");
const expenseIdInput = document.getElementById("expense-id");
const dateInput = document.getElementById("date");
const categoryInput = document.getElementById("category");
const descriptionInput = document.getElementById("description");
const amountInput = document.getElementById("amount");

const filterCategorySelect = document.getElementById("filter-category");
const sortOptionSelect = document.getElementById("sort-option");

const submitButton = document.getElementById("submit-button");
const cancelEditButton = document.getElementById("cancel-edit-button");

const state = {
  expenses: [],
  selectedCategory: "all",
  sortOption: "date-desc",
  editingId: null,
};

function resetForm() {
  form.reset();
  expenseIdInput.value = "";
  state.editingId = null;
  submitButton.textContent = "지출 추가";
  cancelEditButton.classList.add("hidden");
}

function fillFormForEdit(expense) {
  const { id, date, category, description, amount } = expense;

  expenseIdInput.value = id;
  dateInput.value = date;
  categoryInput.value = category;
  descriptionInput.value = description;
  amountInput.value = amount;

  state.editingId = id;
  submitButton.textContent = "지출 수정";
  cancelEditButton.classList.remove("hidden");
}

function updateCategoryFilterOptions() {
  const categories = getUniqueCategories(state.expenses);

  filterCategorySelect.innerHTML = `
    <option value="all">전체</option>
    ${categories
      .map((category) => `<option value="${category}">${category}</option>`)
      .join("")}
  `;

  filterCategorySelect.value = state.selectedCategory;
}

function getProcessedExpenses() {
  const filteredExpenses = filterExpenses(
    state.expenses,
    state.selectedCategory
  );
  const sortedExpenses = sortExpenses(filteredExpenses, state.sortOption);

  return sortedExpenses;
}

function renderApp() {
  const processedExpenses = getProcessedExpenses();
  const stats = calculateStats(processedExpenses);

  renderExpenseList(processedExpenses, {
    onEdit: handleEdit,
    onDelete: handleDelete,
  });

  renderStats(stats);
  updateCategoryFilterOptions();
}

async function loadExpenses() {
  try {
    const expenses = await getExpenses();
    state.expenses = expenses ?? [];
    renderApp();
  } catch (error) {
    showMessage("error", "서버 연결에 실패했습니다.");
  }
}

async function handleSubmit(event) {
  event.preventDefault();

  const expenseData = {
    date: dateInput.value,
    category: categoryInput.value,
    description: descriptionInput.value.trim(),
    amount: Number(amountInput.value),
  };

  try {
    if (state.editingId) {
      await updateExpense(state.editingId, expenseData);
      showMessage("success", "지출이 수정되었습니다.");
    } else {
      await createExpense(expenseData);
      showMessage("success", "지출이 추가되었습니다.");
    }

    resetForm();
    await loadExpenses();
  } catch (error) {
    showMessage("error", "오류가 발생했습니다.");
  }
}

function handleEdit(id) {
  const targetExpense = state.expenses.find((expense) => expense.id === id);

  if (!targetExpense) {
    showMessage("error", "수정할 데이터를 찾을 수 없습니다.");
    return;
  }

  fillFormForEdit(targetExpense);
}

async function handleDelete(id) {
  try {
    await deleteExpense(id);

    if (state.editingId === id) {
      resetForm();
    }

    showMessage("success", "삭제되었습니다.");
    await loadExpenses();
  } catch (error) {
    showMessage("error", "삭제 실패");
  }
}

function handleFilterChange(event) {
  state.selectedCategory = event.target.value;
  renderApp();
}

function handleSortChange(event) {
  state.sortOption = event.target.value;
  renderApp();
}

function bindEvents() {
  form.addEventListener("submit", handleSubmit);
  filterCategorySelect.addEventListener("change", handleFilterChange);
  sortOptionSelect.addEventListener("change", handleSortChange);

  cancelEditButton.addEventListener("click", () => {
    resetForm();
  });
}

function init() {
  bindEvents();
  loadExpenses();
}

init();
