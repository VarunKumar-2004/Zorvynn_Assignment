import React, { useMemo } from 'react';
import { LineChart } from '@mui/x-charts/LineChart';
import { Box, useTheme, Typography, ToggleButtonGroup, ToggleButton } from '@mui/material';
import dayjs from 'dayjs';

export const BalanceTrendChart = ({ transactions, period, onPeriodChange }) => {
  const theme = useTheme();

  const chartData = useMemo(() => {
    // Determine date range based on period
    const now = dayjs();
    let startDate;
    let formatStr;
    const dataPoints = {};

    if (period === 'Week') {
      startDate = now.subtract(7, 'day');
      formatStr = 'ddd'; // Mon, Tue...
      for (let i = 6; i >= 0; i--) {
        dataPoints[now.subtract(i, 'day').format(formatStr)] = { income: 0, expense: 0, balance: 0 };
      }
    } else if (period === 'Month') {
      startDate = now.subtract(1, 'month');
      formatStr = 'MMM DD'; // Oct 01
      for (let i = 29; i >= 0; i--) {
        dataPoints[now.subtract(i, 'day').format(formatStr)] = { income: 0, expense: 0, balance: 0 };
      }
    } else if (period === 'Year') {
      startDate = now.subtract(1, 'year');
      formatStr = 'MMM'; // Jan, Feb
      for (let i = 11; i >= 0; i--) {
        dataPoints[now.subtract(i, 'month').format(formatStr)] = { income: 0, expense: 0, balance: 0 };
      }
    }

    // Since we don't have a starting balance, let's just show cumulative income/expenses
    let runningBalance = 10000; // Simulated starting base balance

    // Sort ascending for chronological calculation
    const sortedTx = [...transactions]
      .filter(t => dayjs(t.date).isAfter(startDate))
      .sort((a, b) => dayjs(a.date).unix() - dayjs(b.date).unix());

    sortedTx.forEach(t => {
      const key = dayjs(t.date).format(formatStr);
      if (dataPoints[key]) {
        if (t.type === 'Income') {
          dataPoints[key].income += t.amount;
          runningBalance += t.amount;
        } else {
          dataPoints[key].expense += t.amount;
          runningBalance -= t.amount;
        }
        dataPoints[key].balance = runningBalance;
      }
    });

    // Handle empty data points and carry over running balance
    let lastBal = 10000;
    const labels = Object.keys(dataPoints);
    const balances = labels.map(key => {
      if (dataPoints[key].balance === 0 && dataPoints[key].income === 0 && dataPoints[key].expense === 0) {
        return lastBal;
      }
      lastBal = dataPoints[key].balance;
      return lastBal;
    });

    return { labels, balances };
  }, [transactions, period]);

  if (chartData.labels.length === 0) {
    return <Typography>No data for this period.</Typography>;
  }

  return (
    <Box sx={{ width: '100%', height: 350, pt: 2 }}>
      <Box sx={{ display: 'flex', justifyContent: 'flex-end', mb: 2, pr: 2 }}>
        <ToggleButtonGroup
          color="primary"
          value={period}
          exclusive
          onChange={(e, val) => val && onPeriodChange(val)}
          size="small"
        >
          <ToggleButton value="Week">1W</ToggleButton>
          <ToggleButton value="Month">1M</ToggleButton>
          <ToggleButton value="Year">1Y</ToggleButton>
        </ToggleButtonGroup>
      </Box>
      <Box sx={{ flexGrow: 1, height: 280 }}>
        <LineChart
          xAxis={[{ data: Array.from({length: chartData.labels.length}, (_, i) => i), valueFormatter: (val) => chartData.labels[val] }]}
          series={[
            {
              data: chartData.balances,
              area: true,
              color: theme.palette.primary.main,
              showMark: false,
              curve: 'catmullRom',
            },
          ]}
          margin={{ top: 10, bottom: 30, left: 60, right: 10 }}
          sx={{
            '.MuiLineElement-root': {
              strokeWidth: 3,
            },
            '.MuiAreaElement-root': {
              fill: `url(#gradient)`,
            },
          }}
        >
          <defs>
            <linearGradient id="gradient" x1="0" x2="0" y1="0" y2="1">
              <stop offset="0%" stopColor={theme.palette.primary.main} stopOpacity={0.4} />
              <stop offset="100%" stopColor={theme.palette.primary.main} stopOpacity={0.05} />
            </linearGradient>
          </defs>
        </LineChart>
      </Box>
    </Box>
  );
};
