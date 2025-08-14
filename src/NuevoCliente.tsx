import { useState } from 'react';
import {
  Box,
  TextField,
  Button,
  Typography,
  Alert,
  Grid,
  MenuItem,
  CircularProgress,
  Card,
  CardContent,
  CardActions
} from '@mui/material';
import { PersonAdd as PersonAddIcon } from '@mui/icons-material';

function NuevoCliente() {
  const [id, setId] = useState('0');
  const [nombre, setNombre] = useState('');
  const [correo, setCorreo] = useState('');
  const [direccion, setDireccion] = useState('');
  const [telefono, setTelefono] = useState('');
  const [rfc, setRfc] = useState('');
  const [tipocuenta, setTipocuenta] = useState('');
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setMessage(null);
    setError(null);
    setId('0');
    const url = 'http://localhost:8000/cliente/create';
    try {
      const response = await fetch(url , {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ parameter: { nombre, correo, direccion, telefono, rfc, tipocuenta } }),
      });
      if (!response.ok) {
        const data = await response.json();
        throw new Error(data.message || 'Error al registrar el cliente');
      }
      setMessage('Cliente registrado exitosamente.');
      setNombre('');
      setCorreo('');
      setDireccion('');
      setTelefono('');
      setRfc('');
      setTipocuenta('');
    } catch (err: any) {
      setError(err.message || 'Error desconocido');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Box p={3} maxWidth={800} mx="auto">
      <Typography variant="h4" component="h2" gutterBottom>
        Nuevo Cliente
      </Typography>
      
      {message && (
        <Alert severity="success" sx={{ mb: 2 }}>
          {message}
        </Alert>
      )}
      
      {error && (
        <Alert severity="error" sx={{ mb: 2 }}>
          {error}
        </Alert>
      )}

      <Card elevation={3}>
        <form onSubmit={handleSubmit}>
          <CardContent>
            <Typography variant="h6" gutterBottom>
              Datos del Cliente
            </Typography>
            <Grid container spacing={3}>
              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  label="Nombre"
                  value={nombre}
                  onChange={e => setNombre(e.target.value)}
                  required
                />
              </Grid>
              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  label="Correo"
                  type="email"
                  value={correo}
                  onChange={e => setCorreo(e.target.value)}
                  required
                />
              </Grid>
              <Grid item xs={12}>
                <TextField
                  fullWidth
                  label="Dirección"
                  value={direccion}
                  onChange={e => setDireccion(e.target.value)}
                  required
                />
              </Grid>
              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  label="Teléfono"
                  value={telefono}
                  onChange={e => setTelefono(e.target.value)}
                  required
                />
              </Grid>
              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  label="RFC"
                  value={rfc}
                  onChange={e => setRfc(e.target.value)}
                  required
                />
              </Grid>
              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  select
                  label="Tipo Cuenta"
                  value={tipocuenta}
                  onChange={e => setTipocuenta(e.target.value)}
                  required
                >
                  <MenuItem value="">Seleccione un tipo</MenuItem>
                  <MenuItem value="Persona Fisica">Persona Física</MenuItem>
                  <MenuItem value="Persona Moral">Persona Moral</MenuItem>
                </TextField>
              </Grid>
            </Grid>
          </CardContent>
          <CardActions sx={{ p: 3, pt: 0 }}>
            <Button
              type="submit"
              variant="contained"
              size="large"
              startIcon={loading ? <CircularProgress size={20} color="inherit" /> : <PersonAddIcon />}
              disabled={loading}
              color="primary"
            >
              {loading ? 'Registrando...' : 'Registrar Cliente'}
            </Button>
          </CardActions>
        </form>
      </Card>
    </Box>
  );
}

export default NuevoCliente;
