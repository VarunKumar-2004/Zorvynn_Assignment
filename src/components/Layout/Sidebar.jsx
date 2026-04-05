import React from 'react';
import { Box, Drawer, List, ListItem, ListItemIcon, ListItemText, Typography, useTheme, Divider, MenuItem, Select, FormControl, InputLabel } from '@mui/material';
import { NavLink, useLocation } from 'react-router-dom';
import DashboardIcon from '@mui/icons-material/Dashboard';
import ReceiptLongIcon from '@mui/icons-material/ReceiptLong';
import InsightsIcon from '@mui/icons-material/Insights';
import CandlestickChartIcon from '@mui/icons-material/CandlestickChart';
import { useAppContext } from '../../context/AppContext';

const DRAWER_WIDTH = 260;

export const Sidebar = ({ mobileOpen, handleDrawerToggle }) => {
  const theme = useTheme();
  const location = useLocation();
  const { role, setRole } = useAppContext();

  const menuItems = [
    { text: 'Dashboard', icon: <DashboardIcon />, path: '/' },
    { text: 'Transactions', icon: <ReceiptLongIcon />, path: '/transactions' },
    { text: 'Insights', icon: <InsightsIcon />, path: '/insights' },
  ];

  const drawer = (
    <Box sx={{ height: '100%', display: 'flex', flexDirection: 'column', bgcolor: theme.palette.background.paper }}>
      <Box sx={{ p: 3, display: 'flex', alignItems: 'center', gap: 1 }}>
        <CandlestickChartIcon color="primary" sx={{ fontSize: 32 }} />
        <Typography variant="h5" sx={{ fontWeight: 800, letterSpacing: -0.5, color: theme.palette.text.primary }}>
          FinDex
        </Typography>
      </Box>

      <Divider sx={{ borderColor: 'rgba(255,255,255,0.05)' }} />

      <List sx={{ px: 2, pt: 3, flexGrow: 1 }}>
        {menuItems.map((item) => {
          const isActive = location.pathname === item.path;
          return (
            <ListItem 
              button="true"
              key={item.text} 
              component={NavLink} 
              to={item.path}
              sx={{
                mb: 1,
                borderRadius: 2,
                color: isActive ? theme.palette.primary.main : theme.palette.text.secondary,
                bgcolor: isActive ? `${theme.palette.primary.main}1A` : 'transparent',
                '&:hover': {
                  bgcolor: isActive ? `${theme.palette.primary.main}2A` : 'action.hover',
                  color: isActive ? theme.palette.primary.main : theme.palette.text.primary,
                }
              }}
            >
              <ListItemIcon sx={{ 
                color: 'inherit',
                minWidth: 40
              }}>
                {item.icon}
              </ListItemIcon>
              <ListItemText 
                primary={item.text} 
                primaryTypographyProps={{ fontWeight: isActive ? 700 : 500 }}
              />
            </ListItem>
          );
        })}
      </List>

      <Box sx={{ p: 3, mt: 'auto' }}>
        <FormControl fullWidth size="small" variant="outlined">
          <InputLabel id="role-select-label" sx={{ color: theme.palette.text.secondary }}>Active Role</InputLabel>
          <Select
            labelId="role-select-label"
            value={role}
            label="Active Role"
            onChange={(e) => setRole(e.target.value)}
            sx={{
              bgcolor: 'background.default',
              '& .MuiSelect-select': { py: 1.5 },
            }}
          >
            <MenuItem value="user">User (View Only)</MenuItem>
            <MenuItem value="admin">Admin (Full Access)</MenuItem>
          </Select>
        </FormControl>
      </Box>
    </Box>
  );

  return (
    <Box component="nav" sx={{ width: { sm: DRAWER_WIDTH }, flexShrink: { sm: 0 } }}>
      <Drawer
        variant="temporary"
        open={mobileOpen}
        onClose={handleDrawerToggle}
        ModalProps={{ keepMounted: true }}
        sx={{
          display: { xs: 'block', sm: 'none' },
          '& .MuiDrawer-paper': { boxSizing: 'border-box', width: DRAWER_WIDTH, borderRight: 'none' },
        }}
      >
        {drawer}
      </Drawer>
      <Drawer
        variant="permanent"
        sx={{
          display: { xs: 'none', sm: 'block' },
          '& .MuiDrawer-paper': { boxSizing: 'border-box', width: DRAWER_WIDTH, borderRight: '1px solid rgba(255,255,255,0.05)' },
        }}
        open
      >
        {drawer}
      </Drawer>
    </Box>
  );
};
