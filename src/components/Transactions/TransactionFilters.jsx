import React from 'react';
import { Box, TextField, MenuItem, InputAdornment, ToggleButton, ToggleButtonGroup } from '@mui/material';
import SearchIcon from '@mui/icons-material/Search';
import { useAppContext } from '../../context/AppContext';

export const TransactionFilters = () => {
  const { filters, setFilters } = useAppContext();

  const handleSearchChange = (e) => {
    setFilters(prev => ({ ...prev, search: e.target.value }));
  };

  const handleCategoryChange = (e) => {
    setFilters(prev => ({ ...prev, category: e.target.value }));
  };

  const handleTypeChange = (e, newValue) => {
    if (newValue !== null) {
      setFilters(prev => ({ ...prev, type: newValue }));
    }
  };

  const CATEGORIES = ['All', 'Food', 'Transport', 'Shopping', 'Bills', 'Entertainment', 'Salary', 'Freelance', 'Investments'];

  return (
    <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 2, mb: 3 }}>
      <TextField
        placeholder="Search description..."
        variant="outlined"
        size="small"
        value={filters.search}
        onChange={handleSearchChange}
        sx={{ minWidth: 250 }}
        InputProps={{
          startAdornment: (
            <InputAdornment position="start">
              <SearchIcon />
            </InputAdornment>
          ),
        }}
      />

      <TextField
        select
        label="Category"
        size="small"
        value={filters.category}
        onChange={handleCategoryChange}
        sx={{ minWidth: 150 }}
      >
        {CATEGORIES.map((option) => (
          <MenuItem key={option} value={option}>
            {option}
          </MenuItem>
        ))}
      </TextField>

      <ToggleButtonGroup
        color="primary"
        value={filters.type}
        exclusive
        onChange={handleTypeChange}
        size="small"
      >
        <ToggleButton value="All">All</ToggleButton>
        <ToggleButton value="Income">Income</ToggleButton>
        <ToggleButton value="Expense">Expense</ToggleButton>
      </ToggleButtonGroup>
    </Box>
  );
};
