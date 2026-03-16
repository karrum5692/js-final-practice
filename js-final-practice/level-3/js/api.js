const BASE_URL = "http://localhost:4000/expenses";

async function request(url, options = {}) {
  const response = await fetch(url, options);

  if (!response.ok) {
    throw new Error("요청에 실패했습니다.");
  }

  return response.json();
}

export async function getExpenses() {
  try {
    return await request(BASE_URL);
  } catch (error) {
    console.error(error);
    throw error;
  }
}

export async function createExpense(expenseData) {
  try {
    return await request(BASE_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(expenseData),
    });
  } catch (error) {
    console.error(error);
    throw error;
  }
}

export async function updateExpense(id, updatedData) {
  try {
    return await request(`${BASE_URL}/${id}`, {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(updatedData),
    });
  } catch (error) {
    console.error(error);
    throw error;
  }
}

export async function deleteExpense(id) {
  try {
    return await request(`${BASE_URL}/${id}`, {
      method: "DELETE",
    });
  } catch (error) {
    console.error(error);
    throw error;
  }
}
