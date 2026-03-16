// import { renderExpense } from "./render/list.js";
// import { renderTotalAmount } from "./render/stats.js";
// import {
//   createExpense,
//   deleteExpense,
//   editExpense,
//   getExpenses,
// } from "./api.js";

// const expenseForm = document.getElementById("expense-form");
// const expenseDate = document.getElementById("form-date");
// const expenseCategory = document.getElementById("category");
// const expenseDescription = document.getElementById("description");
// const expenseAmount = document.getElementById("amount");
// const categoryFilter = document.getElementById("category-filter");
// const submitBtn = document.getElementById("submit-btn");
// const expenseList = document.getElementById("expense-list");

// async function init() {
//   const expenses = await getExpenses();
//   renderExpense(expenses);
//   renderTotalAmount(expenses);
// }

// async function handleSubmit(event) {
//   event.preventDefault();

//   const form = event.target;
//   const editId = form.dataset.editId;

//   const inputs = {
//     date: expenseDate.value,
//     category: expenseCategory.value,
//     description: expenseDescription.value,
//     amount: Number(expenseAmount.value),
//   };

//   if (editId) {
//     await editExpense({ id: editId, ...inputs });
//     delete form.dataset.editId;
//     if (submitBtn) submitBtn.textContent = "추가";
//   } else {
//     await createExpense(inputs);
//   }

//   expenseForm.reset();
//   await init();
// }

// async function handleDelete(event) {
//   if (!event.target.classList.contains("delete-btn")) return;
//   const id = event.target.dataset.id;
//   await deleteExpense(id);
//   await init();
// }

// async function handleEdit(event) {
//   if (!event.target.classList.contains("edit-btn")) return;

//   const id = event.target.dataset.id;

//   const allExpenses = await getExpenses();
//   const target = allExpenses.find((ex) => String(ex.id) === String(id));

//   if (target) {
//     expenseDate.value = target.date;
//     expenseCategory.value = target.category;
//     expenseDescription.value = target.description;
//     expenseAmount.value = target.amount;

//     form.dataset.editId = id;
//     if (submitBtn) submitBtn.textContent = "수정 확인";
//   }
// }

// expenseForm.addEventListener("submit", handleSubmit);

// expenseList.addEventListener("click", (event) => {
//   if (event.target.classList.contains("delete-btn")) {
//     handleDelete(event);
//   } else if (event.target.classList.contains("edit-btn")) {
//     handleEdit(event);
//   }
// });

// categoryFilter.addEventListener("change", renderApp);

// init();

import { renderExpense } from "./render/list.js";
import { renderTotalAmount } from "./render/stats.js";
import {
  createExpense,
  deleteExpense,
  editExpense,
  getExpenses,
} from "./api.js";

const expenseForm = document.getElementById("expense-form");
const expenseDate = document.getElementById("form-date");
const expenseCategory = document.getElementById("category");
const expenseDescription = document.getElementById("description");
const expenseAmount = document.getElementById("amount");
const categoryFilter = document.getElementById("category-filter");
const submitBtn = document.getElementById("submit-btn");
const expenseList = document.getElementById("expense-list");

let allExpenses = [];

function getFilteredExpenses() {
  const selectedCategory = categoryFilter.value;

  if (selectedCategory === "전체") {
    return allExpenses;
  }

  return allExpenses.filter((expense) => expense.category === selectedCategory);
}

function renderApp() {
  const filteredExpenses = getFilteredExpenses();
  renderExpense(filteredExpenses);
  renderTotalAmount(filteredExpenses);
}

async function init() {
  try {
    allExpenses = await getExpenses();
    renderApp();
  } catch (error) {
    console.error(error);
    alert("데이터를 불러오지 못했습니다.");
  }
}

async function handleSubmit(event) {
  event.preventDefault();

  const form = event.target;
  const editId = form.dataset.editId;

  const inputs = {
    date: expenseDate.value,
    category: expenseCategory.value,
    description: expenseDescription.value.trim(),
    amount: Number(expenseAmount.value),
  };

  try {
    if (editId) {
      await editExpense({ id: editId, data: inputs });
      delete form.dataset.editId;
      submitBtn.textContent = "추가";
    } else {
      await createExpense(inputs);
    }

    expenseForm.reset();
    await init();
  } catch (error) {
    console.error(error);
    alert("저장 중 문제가 발생했습니다.");
  }
}

async function handleDelete(event) {
  if (!event.target.classList.contains("delete-btn")) return;

  const id = event.target.dataset.id;

  try {
    await deleteExpense(id);
    await init();
  } catch (error) {
    console.error(error);
    alert("삭제 중 문제가 발생했습니다.");
  }
}

async function handleEdit(event) {
  if (!event.target.classList.contains("edit-btn")) return;

  const id = event.target.dataset.id;

  const target = allExpenses.find(
    (expense) => String(expense.id) === String(id)
  );

  if (!target) return;

  expenseDate.value = target.date;
  expenseCategory.value = target.category;
  expenseDescription.value = target.description;
  expenseAmount.value = target.amount;

  expenseForm.dataset.editId = id;
  submitBtn.textContent = "수정 확인";
}

expenseForm.addEventListener("submit", handleSubmit);

expenseList.addEventListener("click", (event) => {
  if (event.target.classList.contains("delete-btn")) {
    handleDelete(event);
  } else if (event.target.classList.contains("edit-btn")) {
    handleEdit(event);
  }
});

categoryFilter.addEventListener("change", renderApp);

init();
