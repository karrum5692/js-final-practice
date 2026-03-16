// 지출목록 랜더링

export function renderExpense(expenses) {
  const expenseLi = document.getElementById("expense-list");
  expenseLi.innerHTML = "";

  const listContent = expenses
    .map(
      (expenses) =>
        `
    <tr>
        <td>${expenses.date}</td>
        <td>${expenses.category}</td>
        <td>${expenses.description}</td>
        <td>${Number(expenses.amount).toLocaleString()}원</td>
        <td>
        <button class = "edit-btn" data-id="${expenses.id}">수정</button>
        <button class = "delete-btn" data-id="${expenses.id}">삭제</button>
        </td>
    </tr>
    `
    )
    .join("");

  expenseLi.innerHTML = listContent;
}
