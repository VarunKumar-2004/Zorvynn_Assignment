import React, { useMemo } from 'react';
import { Box, Typography, Grid, Paper, Divider } from '@mui/material';
import LocalFireDepartmentIcon from '@mui/icons-material/LocalFireDepartment';
import EmojiEventsIcon from '@mui/icons-material/EmojiEvents';
import SavingsIcon from '@mui/icons-material/Savings';
import WarningIcon from '@mui/icons-material/Warning';
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';
import AssessmentIcon from '@mui/icons-material/Assessment';
import dayjs from 'dayjs';

import { useAppContext } from '../context/AppContext';

export const Insights = () => {
  const { transactions } = useAppContext();

  const insights = useMemo(() => {
    if (!transactions.length) return null;

    const now = dayjs();
    const currentMonthTx = transactions.filter(t => dayjs(t.date).isSame(now, 'month'));
    const lastMonthTx = transactions.filter(t => dayjs(t.date).isSame(now.subtract(1, 'month'), 'month'));

    // Highest Spending Category
    const categoryTotals = transactions
      .filter(t => t.type === 'Expense')
      .reduce((acc, t) => {
        acc[t.category] = (acc[t.category] || 0) + t.amount;
        return acc;
      }, {});

    const topCategory = Object.keys(categoryTotals).sort((a, b) => categoryTotals[b] - categoryTotals[a])[0];

    // Savings Rate (Income vs Expense total)
    const totalIncome = transactions.filter(t => t.type === 'Income').reduce((s, t) => s + t.amount, 0);
    const totalExpense = transactions.filter(t => t.type === 'Expense').reduce((s, t) => s + t.amount, 0);
    const savingsRate = totalIncome > 0 ? ((totalIncome - totalExpense) / totalIncome * 100).toFixed(1) : 0;

    // Largest transaction
    const largestExpense = [...transactions]
      .filter(t => t.type === 'Expense')
      .sort((a, b) => b.amount - a.amount)[0];

    // Average daily spend this month
    const currentMonthExpense = currentMonthTx.filter(t => t.type === 'Expense').reduce((s, t) => s + t.amount, 0);
    const daysInMonth = now.date(); // days passed so far
    const avgDaily = (currentMonthExpense / daysInMonth).toFixed(2);

    return {
      topCategory: { name: topCategory, amount: categoryTotals[topCategory] },
      savingsRate,
      largestExpense,
      avgDaily,
      currentMonthExpense,
      lastMonthExpense: lastMonthTx.filter(t => t.type === 'Expense').reduce((s, t) => s + t.amount, 0)
    };
  }, [transactions]);

  if (!insights) {
    return <Typography>No enough data to generate insights.</Typography>;
  }

  const InsightCard = ({ title, value, subtitle, icon, color }) => (
    <Paper sx={{ p: 3, height: '100%', display: 'flex', alignItems: 'flex-start', gap: 2 }}>
      <Box sx={{ p: 1.5, borderRadius: 2, bgcolor: `${color}1A`, color: color }}>
        {icon}
      </Box>
      <Box>
        <Typography variant="body2" color="text.secondary" fontWeight={600} textTransform="uppercase">
          {title}
        </Typography>
        <Typography variant="h5" fontWeight={700} sx={{ my: 0.5 }}>
          {value}
        </Typography>
        <Typography variant="body2" color="text.secondary">
          {subtitle}
        </Typography>
      </Box>
    </Paper>
  );

  return (
    <Box>
      <Typography variant="h4" fontWeight={700} mb={1}>AI Insights</Typography>
      <Typography variant="body1" color="text.secondary" mb={4}>
        Basic analysis and patterns recognized from your transaction history.
      </Typography>

      <Grid container spacing={3}>
        <Grid size={{ xs: 12, md: 6, lg: 4 }}>
          <InsightCard 
            title="Top Spending Category"
            value={insights.topCategory.name}
            subtitle={`$${insights.topCategory.amount?.toFixed(2)} total spent`}
            icon={<ShoppingCartIcon fontSize="large" />}
            color="#ff9800"
          />
        </Grid>
        
        <Grid size={{ xs: 12, md: 6, lg: 4 }}>
          <InsightCard 
            title="Savings Rate"
            value={`${insights.savingsRate}%`}
            subtitle="Of total historical income"
            icon={<SavingsIcon fontSize="large" />}
            color="#00e676"
          />
        </Grid>

        <Grid size={{ xs: 12, md: 6, lg: 4 }}>
          <InsightCard 
            title="Avg Daily Spend"
            value={`$${insights.avgDaily}`}
            subtitle="Based on this month so far"
            icon={<LocalFireDepartmentIcon fontSize="large" />}
            color="#f44336"
          />
        </Grid>

        <Grid size={{ xs: 12, md: 6, lg: 6 }}>
          <Paper sx={{ p: 3, height: '100%' }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 2 }}>
              <AssessmentIcon color="primary" />
              <Typography variant="h6" fontWeight={700}>Month over Month</Typography>
            </Box>
            <Typography variant="body1" mb={2}>
              You have spent <strong>${insights.currentMonthExpense.toFixed(2)}</strong> so far this month.
              Last month, your total expenses were <strong>${insights.lastMonthExpense.toFixed(2)}</strong>.
            </Typography>
            
            <Box sx={{ background: 'rgba(255,255,255,0.03)', p: 2, borderRadius: 2 }}>
              <Typography variant="body2" color={insights.currentMonthExpense > insights.lastMonthExpense ? 'error.main' : 'success.main'}>
                {insights.currentMonthExpense > insights.lastMonthExpense 
                  ? "⚠️ You are pacing higher than last month. Consider reviewing your casual spending."
                  : "✅ Great job! You are currently spending less than your total from last month."}
              </Typography>
            </Box>
          </Paper>
        </Grid>

        <Grid size={{ xs: 12, md: 6, lg: 6 }}>
           <Paper sx={{ p: 3, height: '100%' }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 2 }}>
              <WarningIcon color="warning" />
              <Typography variant="h6" fontWeight={700}>Notable Transactions</Typography>
            </Box>
            <Typography variant="body2" color="text.secondary" mb={2}>
              Largest single expense recorded:
            </Typography>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid rgba(255,255,255,0.1)', pb: 1, mb: 1 }}>
              <Typography variant="body1">{insights.largestExpense?.description}</Typography>
              <Typography variant="body1" fontWeight={700} color="error.main">
                -${insights.largestExpense?.amount.toFixed(2)}
              </Typography>
            </Box>
            <Typography variant="body2" color="text.secondary" mt={2}>
              Date: {dayjs(insights.largestExpense?.date).format('MMMM D, YYYY')} <br/>
              Category: {insights.largestExpense?.category}
            </Typography>
          </Paper>
        </Grid>

      </Grid>
    </Box>
  );
};
