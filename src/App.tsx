import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link, useLocation } from 'react-router-dom';
import {
  AppBar,
  Toolbar,
  Typography,
  Button,
  Container,
  Box,
  useTheme,
  useMediaQuery,
  Drawer,
  IconButton,
  List,
  ListItem,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Divider
} from '@mui/material';
import {
  Menu as MenuIcon,
  TableView as TableViewIcon,
  PersonAdd as PersonAddIcon,
  Edit as EditIcon,
  Assessment as AssessmentIcon,
  AccountBalance as AccountBalanceIcon,
  Home as HomeIcon
} from '@mui/icons-material';
import ClientesTable from './ClientesTable';
import NuevoCliente from './NuevoCliente';
import EditaCliente from './EditaCliente';
import KYCActividadForm from './KYCActividadForm';
import CarteraTable from './CarteraTable';
import './App.css';

// Navigation items configuration
const navigationItems = [
  { path: '/', label: 'Consulta Clientes', icon: <TableViewIcon />, component: <ClientesTable /> },
  { path: '/nuevo-cliente', label: 'Nuevo Cliente', icon: <PersonAddIcon />, component: <NuevoCliente /> },
  { path: '/editar-cliente', label: 'Editar Cliente', icon: <EditIcon />, component: <EditaCliente /> },
  { path: '/kyc-actividad', label: 'KYC Actividad', icon: <AssessmentIcon />, component: <KYCActividadForm /> },
  { path: '/cartera', label: 'Cartera', icon: <AccountBalanceIcon />, component: <CarteraTable /> }
];

// Mobile Navigation Drawer Component
const MobileDrawer: React.FC<{ open: boolean; onClose: () => void }> = ({ open, onClose }) => {
  const location = useLocation();

  return (
    <Drawer anchor="left" open={open} onClose={onClose}>
      <Box sx={{ width: 250 }} role="presentation" onClick={onClose}>
        <Box sx={{ p: 2, display: 'flex', alignItems: 'center', gap: 1 }}>
          <HomeIcon color="primary" />
          <Typography variant="h6" color="primary">
            Client Management
          </Typography>
        </Box>
        <Divider />
        <List>
          {navigationItems.map((item) => (
            <ListItem key={item.path} disablePadding>
              <ListItemButton
                component={Link}
                to={item.path}
                selected={location.pathname === item.path}
                sx={{
                  '&.Mui-selected': {
                    backgroundColor: 'primary.light',
                    color: 'primary.contrastText',
                    '&:hover': {
                      backgroundColor: 'primary.main',
                    },
                  },
                }}
              >
                <ListItemIcon sx={{ color: location.pathname === item.path ? 'primary.contrastText' : 'inherit' }}>
                  {item.icon}
                </ListItemIcon>
                <ListItemText primary={item.label} />
              </ListItemButton>
            </ListItem>
          ))}
        </List>
      </Box>
    </Drawer>
  );
};

// Main Navigation Bar Component
const NavigationBar: React.FC = () => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
  const location = useLocation();
  const [mobileDrawerOpen, setMobileDrawerOpen] = React.useState(false);

  const handleDrawerToggle = () => {
    setMobileDrawerOpen(!mobileDrawerOpen);
  };

  return (
    <>
      <AppBar position="static" elevation={2}>
        <Toolbar>
          {isMobile && (
            <IconButton
              color="inherit"
              aria-label="open drawer"
              edge="start"
              onClick={handleDrawerToggle}
              sx={{ mr: 2 }}
            >
              <MenuIcon />
            </IconButton>
          )}
          
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, flexGrow: isMobile ? 1 : 0 }}>
            <HomeIcon />
            <Typography variant="h6" component="div" sx={{ flexGrow: isMobile ? 1 : 0 }}>
              Client Management
            </Typography>
          </Box>

          {!isMobile && (
            <Box sx={{ display: 'flex', gap: 1, ml: 'auto' }}>
              {navigationItems.map((item) => (
                <Button
                  key={item.path}
                  color="inherit"
                  component={Link}
                  to={item.path}
                  startIcon={item.icon}
                  variant={location.pathname === item.path ? 'outlined' : 'text'}
                  sx={{
                    borderColor: location.pathname === item.path ? 'white' : 'transparent',
                    '&:hover': {
                      backgroundColor: 'rgba(255, 255, 255, 0.1)',
                    },
                  }}
                >
                  {item.label}
                </Button>
              ))}
            </Box>
          )}
        </Toolbar>
      </AppBar>

      {isMobile && (
        <MobileDrawer open={mobileDrawerOpen} onClose={() => setMobileDrawerOpen(false)} />
      )}
    </>
  );
};

// Main App Component
function App() {
  return (
    <Router>
      <Box sx={{ flexGrow: 1 }}>
        <NavigationBar />
        <Container maxWidth="xl" sx={{ mt: 3, mb: 3 }}>
          <Routes>
            {navigationItems.map((item) => (
              <Route key={item.path} path={item.path} element={item.component} />
            ))}
          </Routes>
        </Container>
      </Box>
    </Router>
  );
}

export default App;
