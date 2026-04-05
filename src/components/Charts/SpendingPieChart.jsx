import React, { useMemo } from 'react';
import { PieChart } from '@mui/x-charts/PieChart';
import { Box, Typography, ToggleButton, ToggleButtonGroup, useTheme } from '@mui/material';
import dayjs from 'dayjs';

const CATEGORY_COLORS = {
  Food: '#ff9800',
  Transport: '#03a9f4',
  Shopping: '#e91e63',
  Bills: '#f44336',
  Entertainment: '#9c27b0',
  Other: '#607d8b'
};

export const SpendingPieChart = ({ transactions, period, onPeriodChange }) => {
  const theme = useTheme();

  const chartData = useMemo(() => {
    const now = dayjs();
    let startDate;

    if (period === 'Week') startDate = now.subtract(7, 'day');
    else if (period === 'Month') startDate = now.subtract(1, 'month');
    else if (period === 'Year') startDate = now.subtract(1, 'year');

    const expenses = transactions.filter(t => t.type === 'Expense' && dayjs(t.date).isAfter(startDate));

    const grouped = expenses.reduce((acc, curr) => {
      acc[curr.category] = (acc[curr.category] || 0) + curr.amount;
      return acc;
    }, {});

    return Object.keys(grouped).map((key, index) => ({
      id: index,
      value: grouped[key],
      label: key,
      color: CATEGORY_COLORS[key] || CATEGORY_COLORS.Other,
    })).sort((a, b) => b.value - a.value); // Sort largest to smallest
  }, [transactions, period]);

  return (
    <Box sx={{ width: '100%', height: 350, pt: 2, display: 'flex', flexDirection: 'column' }}>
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

      {chartData.length > 0 ? (
        <Box sx={{ flexGrow: 1, display: 'flex', justifyContent: 'center' }}>
          <PieChart
            series={[
              {
                data: chartData,
                innerRadius: 60,
                outerRadius: 100,
                paddingAngle: 5,
                cornerRadius: 5,
                cx: 140, // offset left to make room for legend
                highlightScope: { faded: 'global', highlighted: 'item' },
                faded: { innerRadius: 30, additionalRadius: -30, color: 'gray' },
              },
            ]}
            slotProps={{
              legend: {
                direction: 'column',
                position: { vertical: 'middle', horizontal: 'right' },
                itemMarkWidth: 10,
                itemMarkHeight: 10,
                markGap: 5,
                itemGap: 10,
                labelStyle: {
                  fontSize: 12,
                  fill: theme.palette.text.primary,
                },
              },
            }}
            margin={{ right: 5 }}
            height={260}
          />
        </Box>
      ) : (
        <Box sx={{ flexGrow: 1, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <Typography color="text.secondary">No expenses in this period.</Typography>
        </Box>
      )}
    </Box>
  );
};
