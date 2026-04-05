import React from 'react';
import { AppBar, Toolbar, IconButton, Typography, Box, useTheme, Avatar, Chip } from '@mui/material';
import MenuIcon from '@mui/icons-material/Menu';
import LightModeIcon from '@mui/icons-material/LightMode';
import DarkModeIcon from '@mui/icons-material/DarkMode';
import NotificationsIcon from '@mui/icons-material/Notifications';
import { useLocation } from 'react-router-dom';
import { useThemeContext } from '../../theme/ThemeContext';
import { useAppContext } from '../../context/AppContext';

export const TopBar = ({ handleDrawerToggle }) => {
  const theme = useTheme();
  const { mode, toggleTheme } = useThemeContext();
  const { role } = useAppContext();
  const location = useLocation();

  const getPageTitle = () => {
    switch(location.pathname) {
      case '/': return 'Dashboard';
      case '/transactions': return 'Transactions';
      case '/insights': return 'Insights';
      default: return 'Overview';
    }
  };

  return (
    <AppBar
      position="sticky"
      elevation={0}
      sx={{
        width: '100%',
        bgcolor: 'background.default',
        color: 'text.primary',
        borderBottom: '1px solid rgba(255,255,255,0.05)',
        backdropFilter: 'blur(8px)',
        backgroundColor: `${theme.palette.background.default}E6`,
      }}
    >
      <Toolbar sx={{ justifyContent: 'space-between', minHeight: '70px !important' }}>
        <Box sx={{ display: 'flex', alignItems: 'center' }}>
          <IconButton
            color="inherit"
            edge="start"
            onClick={handleDrawerToggle}
            sx={{ mr: 2, display: { sm: 'none' } }}
          >
            <MenuIcon />
          </IconButton>
          <Typography variant="h6" noWrap component="h1" sx={{ fontWeight: 700 }}>
            {getPageTitle()}
          </Typography>
          <Chip 
            label={role === 'admin' ? 'Admin Mode' : 'User Mode'} 
            color={role === 'admin' ? 'secondary' : 'default'}
            size="small"
            sx={{ ml: 2, fontWeight: 600, display: { xs: 'none', md: 'flex' } }}
          />
        </Box>

        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
          <IconButton color="inherit" onClick={toggleTheme}>
            {mode === 'dark' ? <LightModeIcon /> : <DarkModeIcon />}
          </IconButton>
          <IconButton color="inherit">
            <NotificationsIcon />
          </IconButton>
          <Avatar sx={{ width: 36, height: 36, ml: 1, bgcolor: theme.palette.primary.main, fontWeight: 600 }}>
            {role === 'admin' ? 'A' : 'U'}
          </Avatar>
        </Box>
      </Toolbar>
    </AppBar>
  );
};
