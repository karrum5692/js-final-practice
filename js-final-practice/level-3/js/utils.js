export function formatCurrency(value) {
  return `${Number(value).toLocaleString()}원`;
}

export function getUniqueCategories(expenses) {
  const categories = expenses
    .map((expense) => expense?.category)
    .filter(Boolean);
  return [...new Set(categories)];
}

export function filterExpenses(expenses, category) {
  if (category === "all") {
    return [...expenses];
  }

  return expenses.filter((expense) => expense.category === category);
}

export function sortExpenses(expenses, sortOption) {
  const copiedExpenses = [...expenses];

  return copiedExpenses.sort((a, b) => {
    if (sortOption === "amount-asc") {
      return a.amount - b.amount;
    }

    if (sortOption === "amount-desc") {
      return b.amount - a.amount;
    }

    if (sortOption === "date-asc") {
      return new Date(a.date) - new Date(b.date);
    }

    return new Date(b.date) - new Date(a.date);
  });
}

export function calculateStats(expenses) {
  const totalAmount = expenses.reduce((sum, { amount }) => {
    return sum + Number(amount);
  }, 0);

  const averageAmount =
    expenses.length === 0 ? 0 : Math.round(totalAmount / expenses.length);

  const categoryTotals = expenses.reduce((acc, expense) => {
    const { category, amount } = expense;
    const currentAmount = acc[category] ?? 0;

    return {
      ...acc,
      [category]: currentAmount + Number(amount),
    };
  }, {});

  return {
    totalAmount,
    averageAmount,
    count: expenses.length,
    categoryTotals,
  };
}
