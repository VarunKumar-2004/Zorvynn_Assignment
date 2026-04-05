import React, { useState, useMemo } from 'react';
import { Box, Typography, Paper, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, IconButton, Button, Chip } from '@mui/material';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import AddIcon from '@mui/icons-material/Add';
import dayjs from 'dayjs';

import { useAppContext } from '../context/AppContext';
import { TransactionFilters } from '../components/Transactions/TransactionFilters';
import { TransactionDialog } from '../components/Transactions/TransactionDialog';
import { EmptyState } from '../components/Common/EmptyState';

export const Transactions = () => {
  const { transactions, role, filters, addTransaction, editTransaction, deleteTransaction } = useAppContext();
  
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editingTx, setEditingTx] = useState(null);

  const filteredTransactions = useMemo(() => {
    return transactions.filter(t => {
      const matchSearch = t.description.toLowerCase().includes(filters.search.toLowerCase());
      const matchCategory = filters.category === 'All' || t.category === filters.category;
      const matchType = filters.type === 'All' || t.type === filters.type;
      return matchSearch && matchCategory && matchType;
    });
  }, [transactions, filters]);

  const handleAddClick = () => {
    setEditingTx(null);
    setDialogOpen(true);
  };

  const handleEditClick = (tx) => {
    setEditingTx(tx);
    setDialogOpen(true);
  };

  const handleDeleteClick = (id) => {
    if (window.confirm("Are you sure you want to delete this transaction?")) {
      deleteTransaction(id);
    }
  };

  const handleSaveTx = (tx) => {
    if (editingTx) {
      editTransaction(tx);
    } else {
      addTransaction({ ...tx, id: Math.random().toString(36).substr(2, 9) });
    }
    setDialogOpen(false);
  };

  return (
    <Box>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 3, flexWrap: 'wrap', gap: 2 }}>
        <Box>
          <Typography variant="h4" fontWeight={700} mb={1}>Transactions</Typography>
          <Typography color="text.secondary">View and manage your financial records.</Typography>
        </Box>
        {role === 'admin' && (
          <Button 
            variant="contained" 
            color="primary" 
            startIcon={<AddIcon />} 
            onClick={handleAddClick}
            sx={{ px: 3, py: 1 }}
          >
            Add Transaction
          </Button>
        )}
      </Box>

      <Paper sx={{ p: { xs: 2, md: 3 }, mb: 3 }}>
        <TransactionFilters />
        
        {filteredTransactions.length > 0 ? (
          <TableContainer>
            <Table sx={{ minWidth: 650 }}>
              <TableHead>
                <TableRow>
                  <TableCell sx={{ fontWeight: 600 }}>Date</TableCell>
                  <TableCell sx={{ fontWeight: 600 }}>Description</TableCell>
                  <TableCell sx={{ fontWeight: 600 }}>Category</TableCell>
                  <TableCell align="right" sx={{ fontWeight: 600 }}>Amount</TableCell>
                  {role === 'admin' && <TableCell align="center" sx={{ fontWeight: 600 }}>Actions</TableCell>}
                </TableRow>
              </TableHead>
              <TableBody>
                {filteredTransactions.map((tx) => (
                  <TableRow key={tx.id} sx={{ '&:hover': { bgcolor: 'action.hover' } }}>
                    <TableCell>{dayjs(tx.date).format('MMM DD, YYYY')}</TableCell>
                    <TableCell>{tx.description}</TableCell>
                    <TableCell>
                      <Chip label={tx.category} size="small" variant="outlined" />
                    </TableCell>
                    <TableCell align="right">
                      <Typography 
                        fontWeight={600} 
                        color={tx.type === 'Income' ? 'success.main' : 'text.primary'}
                      >
                        {tx.type === 'Income' ? '+' : '-'}${tx.amount.toFixed(2)}
                      </Typography>
                    </TableCell>
                    {role === 'admin' && (
                      <TableCell align="center">
                        <IconButton size="small" color="primary" onClick={() => handleEditClick(tx)}>
                          <EditIcon fontSize="small" />
                        </IconButton>
                        <IconButton size="small" color="error" onClick={() => handleDeleteClick(tx.id)}>
                          <DeleteIcon fontSize="small" />
                        </IconButton>
                      </TableCell>
                    )}
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
        ) : (
          <EmptyState message="No transactions found matching your filters." />
        )}
      </Paper>

      {dialogOpen && (
        <TransactionDialog 
          open={dialogOpen} 
          onClose={() => setDialogOpen(false)} 
          onSave={handleSaveTx}
          transaction={editingTx}
        />
      )}
    </Box>
  );
};
