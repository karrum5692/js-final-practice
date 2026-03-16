/**
 * 지출 목록을 화면에 렌더링합니다.
 * - #expense-list (tbody)에 지출 항목들을 <tr>로 렌더링하세요
 * - 각 행에 날짜, 카테고리, 설명, 금액, 삭제 버튼을 포함하세요
 * - 삭제 버튼에는 data-id 속성으로 해당 지출의 id를 저장하세요
 * - 삭제 버튼의 class는 "btn-delete"로 설정하세요
 *
 * 힌트:
 * - innerHTML이나 insertAdjacentHTML을 사용하세요
 * - 금액은 toLocaleString()으로 천단위 구분자를 추가하면 좋습니다
 *
 * @param {Array} expenses - 지출 객체 배열
 */

export function renderExpenses(expenses) {
  const tbody = document.getElementById("expense-list");
  tbody.innerHTML = "";

  const htmlContent = expenses
    .map(
      (expense) => `
    <tr>
      <td>${expense.date}</td>
      <td>${expense.category}</td>
      <td>${expense.description}</td>
      <td class="amount-cell">${expense.amount.toLocaleString()}원</td>
      <td>
        <button class="btn-delete" data-id="${expense.id}">삭제</button>
      </td>
    </tr>
  `
    )
    .join("");

  tbody.innerHTML = htmlContent;
}
