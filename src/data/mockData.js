import dayjs from 'dayjs';

const generateId = () => Math.random().toString(36).substring(2, 9);

const CATEGORIES = {
  Food: 'Expense',
  Transport: 'Expense',
  Shopping: 'Expense',
  Bills: 'Expense',
  Entertainment: 'Expense',
  Salary: 'Income',
  Freelance: 'Income',
  Investments: 'Income',
};

export const generateMockTransactions = () => {
  const transactions = [];
  const now = dayjs();

  // Steady income
  for (let i = 0; i < 12; i++) {
    transactions.push({
      id: generateId(),
      date: now.subtract(i, 'month').startOf('month').add(1, 'day').format('YYYY-MM-DD'),
      amount: 4500,
      category: 'Salary',
      type: 'Income',
      description: 'Monthly Salary',
    });
  }

  // Random expenses and other income
  const expenses = [
    { cat: 'Food', min: 10, max: 100, desc: ['Grocery Run', 'Dinner out', 'Coffee shop', 'Lunch delivery'] },
    { cat: 'Transport', min: 15, max: 60, desc: ['Uber', 'Gas station', 'Subway pass'] },
    { cat: 'Shopping', min: 50, max: 300, desc: ['Clothes', 'Electronics', 'Amazon', 'Home goods'] },
    { cat: 'Bills', min: 50, max: 200, desc: ['Internet', 'Electricity', 'Water', 'Phone build'] },
    { cat: 'Entertainment', min: 20, max: 150, desc: ['Movie tickets', 'Concert', 'Game purchase', 'Subscription'] },
  ];


  for (let i = 0; i < 100; i++) {
    const daysAgo = Math.floor(Math.random() * 365);
    const date = now.subtract(daysAgo, 'day').format('YYYY-MM-DD');
    const expMatch = expenses[Math.floor(Math.random() * expenses.length)];
    const amount = Number((Math.random() * (expMatch.max - expMatch.min) + expMatch.min).toFixed(2));
    const description = expMatch.desc[Math.floor(Math.random() * expMatch.desc.length)];

    transactions.push({
      id: generateId(),
      date,
      amount,
      category: expMatch.cat,
      type: 'Expense',
      description,
    });
  }

  // Intermittent freelance
  for (let i = 0; i < 5; i++) {
    const daysAgo = Math.floor(Math.random() * 365);
    const date = now.subtract(daysAgo, 'day').format('YYYY-MM-DD');

    transactions.push({
      id: generateId(),
      date,
      amount: Number((Math.random() * 500 + 300).toFixed(2)),
      category: 'Freelance',
      type: 'Income',
      description: 'Client work',
    });
  }

  // Sort by date descending
  return transactions.sort((a, b) => dayjs(b.date).unix() - dayjs(a.date).unix());
};

export const initialMockData = generateMockTransactions();
