import React, { useState, useMemo } from 'react';
import { Grid, Typography, Box, Paper, IconButton, Tooltip } from '@mui/material';
import { Link as RouterLink } from 'react-router-dom';
import AccountBalanceWalletIcon from '@mui/icons-material/AccountBalanceWallet';
import AddCircleIcon from '@mui/icons-material/AddCircle';
import ArrowDownwardIcon from '@mui/icons-material/ArrowDownward';
import ArrowUpwardIcon from '@mui/icons-material/ArrowUpward';
import ReceiptIcon from '@mui/icons-material/Receipt';
import dayjs from 'dayjs';

import { useAppContext } from '../context/AppContext';
import { SummaryCard } from '../components/Cards/SummaryCard';
import { BalanceTrendChart } from '../components/Charts/BalanceTrendChart';
import { SpendingPieChart } from '../components/Charts/SpendingPieChart';

export const Dashboard = () => {
  const { transactions, role } = useAppContext();
  const [balancePeriod, setBalancePeriod] = useState('Month');
  const [spendingPeriod, setSpendingPeriod] = useState('Month');

  const stats = useMemo(() => {
    let income = 0;
    let expenses = 0;
    
    // Simulate current month vs last month for trends
    const now = dayjs();
    let currentPeriodIncome = 0;
    let currentPeriodExpense = 0;
    let lastPeriodIncome = 0;
    let lastPeriodExpense = 0;

    transactions.forEach(t => {
      const isCurrentMonth = dayjs(t.date).isSame(now, 'month');
      const isLastMonth = dayjs(t.date).isSame(now.subtract(1, 'month'), 'month');

      if (t.type === 'Income') {
        income += t.amount;
        if (isCurrentMonth) currentPeriodIncome += t.amount;
        if (isLastMonth) lastPeriodIncome += t.amount;
      } else {
        expenses += t.amount;
        if (isCurrentMonth) currentPeriodExpense += t.amount;
        if (isLastMonth) lastPeriodExpense += t.amount;
      }
    });

    const calculateTrend = (current, last) => {
      if (last === 0) return 100;
      return Math.round(((current - last) / last) * 100);
    };

    return {
      balance: income - expenses + 10000, // base 10k
      income,
      expenses,
      count: transactions.length,
      incomeTrend: calculateTrend(currentPeriodIncome, lastPeriodIncome),
      expenseTrend: calculateTrend(currentPeriodExpense, lastPeriodExpense),
      balanceTrend: calculateTrend(currentPeriodIncome - currentPeriodExpense, lastPeriodIncome - lastPeriodExpense)
    };
  }, [transactions]);

  return (
    <Box>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 4 }}>
        <Typography variant="h4" fontWeight={700}>Overview</Typography>
        {role === 'admin' && (
          <Tooltip title="Add Transaction (Go to Transactions Page)">
            <IconButton component={RouterLink} to="/transactions" color="primary" size="large">
              <AddCircleIcon fontSize="large" />
            </IconButton>
          </Tooltip>
        )}
      </Box>

      {/* Summary Cards */}
      <Grid container spacing={3} mb={4}>
        <Grid size={{ xs: 12, sm: 6, md: 3 }}>
          <SummaryCard 
            title="Total Balance" 
            value={stats.balance} 
            icon={<AccountBalanceWalletIcon />} 
            trend={stats.balanceTrend}
          />
        </Grid>
        <Grid size={{ xs: 12, sm: 6, md: 3 }}>
          <SummaryCard 
            title="Income" 
            value={stats.income} 
            icon={<ArrowUpwardIcon />} 
            trend={stats.incomeTrend}
          />
        </Grid>
        <Grid size={{ xs: 12, sm: 6, md: 3 }}>
          <SummaryCard 
            title="Expenses" 
            value={stats.expenses} 
            icon={<ArrowDownwardIcon />} 
            trend={-stats.expenseTrend} // Negate for expenses (higher is worse)
          />
        </Grid>
        <Grid size={{ xs: 12, sm: 6, md: 3 }}>
          <SummaryCard 
            title="Transactions" 
            value={stats.count} 
            prefix=""
            icon={<ReceiptIcon />} 
          />
        </Grid>
      </Grid>

      {/* Charts */}
      <Grid container spacing={3}>
        <Grid size={{ xs: 12, lg: 8 }}>
          <Paper sx={{ p: 3, height: '100%' }}>
            <Typography variant="h6" fontWeight={700} mb={1}>Balance Trend</Typography>
            <BalanceTrendChart 
              transactions={transactions} 
              period={balancePeriod} 
              onPeriodChange={setBalancePeriod} 
            />
          </Paper>
        </Grid>
        <Grid size={{ xs: 12, lg: 4 }}>
          <Paper sx={{ p: 3, height: '100%' }}>
            <Typography variant="h6" fontWeight={700} mb={1}>Spending Breakdown</Typography>
            <SpendingPieChart 
              transactions={transactions} 
              period={spendingPeriod} 
              onPeriodChange={setSpendingPeriod} 
            />
          </Paper>
        </Grid>
      </Grid>
    </Box>
  );
};
