import { useState, useEffect } from 'react';
import jsPDF from 'jspdf';
import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  TextField,
  Button,
  Typography,
  Box,
  TableSortLabel,
  Pagination,
  CircularProgress,
  Alert
} from '@mui/material';
import { GetApp as GetAppIcon } from '@mui/icons-material';

// Placeholder interface, adjust fields as needed
export interface Cliente {
  id: number;
  nombre: string;
  correo: string;
  direccion: string;
  telefono: string;
  rfc: string;
  tipocuenta: string;
}

const baseURL = "http://localhost:8000/cliente/";

const ITEMS_PER_PAGE = 5;

function ClientesTable() {
  const [clientes, setClientes] = useState<Cliente[] | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [search, setSearch] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [sortField, setSortField] = useState<keyof Cliente>('id');
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('asc');
  const [dateTime, setDateTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setDateTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    fetch(baseURL)
      .then((res) => {
        if (!res.ok) throw new Error('Error al obtener los clientes');
        return res.json();
      })
      .then((data) => {
        if (Array.isArray(data.result)) {
          setClientes(data.result);
        } else {
          setClientes([]);
        }
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  }, []);

  useEffect(() => {
    setCurrentPage(1);
  }, [search, sortField, sortOrder]);

  if (loading) return (
    <Box display="flex" justifyContent="center" alignItems="center" minHeight="200px">
      <CircularProgress />
    </Box>
  );
  if (error) return (
    <Box p={2}>
      <Alert severity="error">{error}</Alert>
    </Box>
  );
  if (!clientes) return (
    <Box p={2}>
      <Alert severity="info">No hay clientes.</Alert>
    </Box>
  );

  // Filter clientes by search term (case-insensitive, all fields)
  const filteredClientes = clientes.filter((cliente) => {
    const term = search.toLowerCase();
    return (
      (cliente.nombre ?? '').toLowerCase().includes(term) ||
      (cliente.correo ?? '').toLowerCase().includes(term) ||
      (cliente.direccion ?? '').toLowerCase().includes(term) ||
      (cliente.telefono ?? '').toLowerCase().includes(term) ||
      (cliente.rfc ?? '').toLowerCase().includes(term) ||
      (cliente.tipocuenta ?? '').toLowerCase().includes(term)
    );
  });

  // Sort filtered clientes
  const sortedClientes = [...filteredClientes].sort((a, b) => {
    const aValue = a[sortField];
    const bValue = b[sortField];
    if (aValue < bValue) return sortOrder === 'asc' ? -1 : 1;
    if (aValue > bValue) return sortOrder === 'asc' ? 1 : -1;
    return 0;
  });

  // Pagination
  const totalPages = Math.ceil(sortedClientes.length / ITEMS_PER_PAGE);
  const paginatedClientes = sortedClientes.slice(
    (currentPage - 1) * ITEMS_PER_PAGE,
    currentPage * ITEMS_PER_PAGE
  );

  // Handle sorting
  const handleSort = (field: keyof Cliente) => {
    if (sortField === field) {
      setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc');
    } else {
      setSortField(field);
      setSortOrder('asc');
    }
  };

  // Handle page change
  const goToPage = (page: number) => {
    if (page >= 1 && page <= totalPages) {
      setCurrentPage(page);
    }
  };

  // PDF generation
  const handleGeneratePDF = () => {
    if (!clientes || clientes.length === 0) return;
    const doc = new jsPDF();
    doc.setFontSize(16);
    doc.text('Lista de Clientes', 14, 16);
    doc.setFontSize(10);
    const columns = ['ID', 'Nombre', 'Correo', 'Dirección', 'Teléfono', 'RFC', 'Tipo Cuenta'];
    const rows = clientes.map(c => [c.id, c.nombre, c.correo, c.direccion, c.telefono, c.rfc, c.tipocuenta]);
    // Table header
    let y = 26;
    doc.text(columns, 14, y);
    y += 6;
    // Table rows
    rows.forEach(row => {
      doc.text(row.map(String), 14, y);
      y += 6;
      if (y > 280) {
        doc.addPage();
        y = 16;
      }
    });
    doc.save('clientes.pdf');
  };

  return (
    <Box p={3}>
      <Typography variant="h6" component="h2" gutterBottom>
        Clientes
      </Typography>
      <Box display="flex" justifyContent="space-between" alignItems="center" mb={2}>
        <Typography variant="body2" color="text.secondary">
          {dateTime.toLocaleDateString()} {dateTime.toLocaleTimeString()}
        </Typography>
        <Button
          variant="contained"
          startIcon={<GetAppIcon />}
          onClick={handleGeneratePDF}
          color="primary"
        >
          Generar PDF
        </Button>
      </Box>
      <TextField
        fullWidth
        variant="outlined"
        placeholder="Buscar cliente..."
        value={search}
        onChange={e => setSearch(e.target.value)}
        sx={{ mb: 2 }}
      />
      <TableContainer component={Paper}>
        <Table sx={{ minWidth: 650 }} aria-label="clientes table">
          <TableHead>
            <TableRow>
              <TableCell>
                <TableSortLabel
                  active={sortField === 'id'}
                  direction={sortField === 'id' ? sortOrder : 'asc'}
                  onClick={() => handleSort('id')}
                >
                  ID
                </TableSortLabel>
              </TableCell>
              <TableCell>
                <TableSortLabel
                  active={sortField === 'nombre'}
                  direction={sortField === 'nombre' ? sortOrder : 'asc'}
                  onClick={() => handleSort('nombre')}
                >
                  Nombre
                </TableSortLabel>
              </TableCell>
              <TableCell>
                <TableSortLabel
                  active={sortField === 'correo'}
                  direction={sortField === 'correo' ? sortOrder : 'asc'}
                  onClick={() => handleSort('correo')}
                >
                  Correo
                </TableSortLabel>
              </TableCell>
              <TableCell>
                <TableSortLabel
                  active={sortField === 'direccion'}
                  direction={sortField === 'direccion' ? sortOrder : 'asc'}
                  onClick={() => handleSort('direccion')}
                >
                  Dirección
                </TableSortLabel>
              </TableCell>
              <TableCell>
                <TableSortLabel
                  active={sortField === 'telefono'}
                  direction={sortField === 'telefono' ? sortOrder : 'asc'}
                  onClick={() => handleSort('telefono')}
                >
                  Teléfono
                </TableSortLabel>
              </TableCell>
              <TableCell>
                <TableSortLabel
                  active={sortField === 'rfc'}
                  direction={sortField === 'rfc' ? sortOrder : 'asc'}
                  onClick={() => handleSort('rfc')}
                >
                  RFC
                </TableSortLabel>
              </TableCell>
              <TableCell>
                <TableSortLabel
                  active={sortField === 'tipocuenta'}
                  direction={sortField === 'tipocuenta' ? sortOrder : 'asc'}
                  onClick={() => handleSort('tipocuenta')}
                >
                  Tipo Cuenta
                </TableSortLabel>
              </TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {paginatedClientes.length === 0 ? (
              <TableRow>
                <TableCell colSpan={7} align="center">
                  <Typography variant="body2" color="text.secondary">
                    No hay clientes que coincidan.
                  </Typography>
                </TableCell>
              </TableRow>
            ) : (
              paginatedClientes.map((cliente) => (
                <TableRow key={cliente.id} hover>
                  <TableCell>{cliente.id}</TableCell>
                  <TableCell>{cliente.nombre}</TableCell>
                  <TableCell>{cliente.correo}</TableCell>
                  <TableCell>{cliente.direccion}</TableCell>
                  <TableCell>{cliente.telefono}</TableCell>
                  <TableCell>{cliente.rfc}</TableCell>
                  <TableCell>{cliente.tipocuenta}</TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </TableContainer>
      {/* Pagination Controls */}
      {totalPages > 1 && (
        <Box display="flex" justifyContent="center" mt={2}>
          <Pagination
            count={totalPages}
            page={currentPage}
            onChange={(_, page) => goToPage(page)}
            color="primary"
            showFirstButton
            showLastButton
          />
        </Box>
      )}
    </Box>
  );
}

export default ClientesTable;