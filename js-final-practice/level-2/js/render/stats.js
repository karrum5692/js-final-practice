// 총합계 양 등 랜더링

export function renderTotalAmount(expenses) {
  const totalAmount = document.getElementById("total-amount");

  const total = expenses.reduce((sum, expense) => {
    return sum + Number(expense.amount);
  }, 0);

  totalAmount.textContent = `${total.toLocaleString()}원`;
}
