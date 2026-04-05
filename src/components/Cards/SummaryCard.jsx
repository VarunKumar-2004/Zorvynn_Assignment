import React from 'react';
import { Card, CardContent, Typography, Box, useTheme } from '@mui/material';
import TrendingUpIcon from '@mui/icons-material/TrendingUp';
import TrendingDownIcon from '@mui/icons-material/TrendingDown';

export const SummaryCard = ({ title, value, prefix = '$', icon, trend }) => {
  const theme = useTheme();
  
  return (
    <Card sx={{ height: '100%', display: 'flex', flexDirection: 'column', position: 'relative', overflow: 'hidden' }}>
      {/* Decorative gradient blur in background */}
      <Box
        sx={{
          position: 'absolute',
          top: -20,
          right: -20,
          width: 80,
          height: 80,
          borderRadius: '50%',
          background: theme.palette.primary.main,
          opacity: 0.1,
          filter: 'blur(30px)',
        }}
      />
      
      <CardContent sx={{ flexGrow: 1, display: 'flex', flexDirection: 'column', gap: 1 }}>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
          <Typography color="text.secondary" variant="subtitle2" sx={{ fontWeight: 600, textTransform: 'uppercase', letterSpacing: 0.5 }}>
            {title}
          </Typography>
          <Box sx={{ 
            color: theme.palette.primary.main, 
            backgroundColor: `${theme.palette.primary.main}15`, 
            p: 1, 
            borderRadius: '50%',
            display: 'flex',
          }}>
            {icon}
          </Box>
        </Box>
        
        <Typography variant="h4" sx={{ fontWeight: 700, mt: 1 }}>
          {prefix}{typeof value === 'number' ? value.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 }) : value}
        </Typography>
        
        {trend !== undefined && (
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5, mt: 'auto', pt: 1 }}>
            {trend >= 0 ? (
              <TrendingUpIcon sx={{ color: theme.palette.success.main, fontSize: 20 }} />
            ) : (
              <TrendingDownIcon sx={{ color: theme.palette.error.main, fontSize: 20 }} />
            )}
            <Typography variant="body2" sx={{ 
              color: trend >= 0 ? theme.palette.success.main : theme.palette.error.main,
              fontWeight: 600
            }}>
              {Math.abs(trend)}%
            </Typography>
            <Typography variant="body2" color="text.secondary" sx={{ ml: 0.5 }}>
              vs last period
            </Typography>
          </Box>
        )}
      </CardContent>
    </Card>
  );
};
