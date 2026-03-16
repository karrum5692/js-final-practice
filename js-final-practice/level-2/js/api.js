// const BASE_URL = "http://localhost:4000/expenses";

// export async function getExpenses() {
//   const response = await fetch(BASE_URL);
//   const expenseData = await response.json();

//   return expenseData;
// }

// export async function createExpense(expenseData) {
//   const response = await fetch(BASE_URL, {
//     method: "POST",
//     headers: {
//       "Content-Type": "application/json",
//     },
//     body: JSON.stringify(expenseData),
//   });
//   return await response.json();
// }

// export async function deleteExpense(id) {
//   const response = await fetch(BASE_URL + `/${id}`, {
//     method: "DELETE",
//     headers: {
//       "Content-Type": "application/json",
//     },
//   });
//   return await response.json();
// }

// export async function editExpense(expenseData) {
//   const { id, ...data } = expenseData;

//   const response = await fetch(BASE_URL + `/${id}`, {
//     method: "PATCH",
//     headers: {
//       "Content-Type": "application/json",
//     },
//     body: JSON.stringify(data),
//   });

//   return await response.json();
// }

const BASE_URL = "http://localhost:4000/expenses";

export async function getExpenses() {
  const response = await fetch(BASE_URL);

  if (!response.ok) {
    throw new Error("지출 목록 조회 실패");
  }

  return await response.json();
}

export async function createExpense(expenseData) {
  const response = await fetch(BASE_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(expenseData),
  });

  if (!response.ok) {
    throw new Error("지출 추가 실패");
  }

  return await response.json();
}

export async function deleteExpense(id) {
  const response = await fetch(`${BASE_URL}/${id}`, {
    method: "DELETE",
    headers: {
      "Content-Type": "application/json",
    },
  });

  if (!response.ok) {
    throw new Error("지출 삭제 실패");
  }

  return true;
}

export async function editExpense(expenseData) {
  const { id, data } = expenseData;

  const response = await fetch(`${BASE_URL}/${id}`, {
    method: "PATCH",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  });

  if (!response.ok) {
    throw new Error("지출 수정 실패");
  }

  return await response.json();
}
