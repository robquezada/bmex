import { useState } from 'react';
import {
  Box,
  TextField,
  Button,
  Typography,
  Alert,
  Paper,
  Grid,
  MenuItem,
  CircularProgress,
  Card,
  CardContent,
  CardActions
} from '@mui/material';
import { Search as SearchIcon, Save as SaveIcon } from '@mui/icons-material';

function EditaCliente() {
  const [id, setId] = useState('');
  const [nombre, setNombre] = useState('');
  const [correo, setCorreo] = useState('');
  const [direccion, setDireccion] = useState('');
  const [telefono, setTelefono] = useState('');
  const [rfc, setRfc] = useState('');
  const [tipocuenta, setTipocuenta] = useState('');
  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(false);
  const [message, setMessage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleFetch = async () => {
    setFetching(true);
    setMessage(null);
    setError(null);
    try {
      const response = await fetch(`http://localhost:8000/cliente/${id}`);
      if (!response.ok) {
        throw new Error('Cliente no encontrado');
      }
      const data = await response.json();
      setNombre(data.nombre || '');
      setCorreo(data.correo || '');
      setDireccion(data.direccion || '');
      setTelefono(data.telefono || '');
      setRfc(data.rfc || '');
      setTipocuenta(data.tipocuenta || '');
      setMessage('Cliente encontrado. Puedes editar los datos.');
    } catch (err: any) {
      setError(err.message || 'Error desconocido');
      setNombre('');
      setCorreo('');
      setDireccion('');
      setTelefono('');
      setRfc('');
      setTipocuenta('');
    } finally {
      setFetching(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setMessage(null);
    setError(null);
    try {
      const response = await fetch(`http://localhost:8000/cliente/update/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          parameter: {
            id: Number(id),
            nombre,
            correo,
            direccion,
            telefono,
            rfc,
            tipocuenta
          }
        }),
      });
        
      if (!response.ok) {
        const data = await response.json();
        
        throw new Error(data.message || 'Error al actualizar el cliente');
      }
      setMessage('Cliente actualizado exitosamente.');
    } catch (err: any) {
      setError(err.message || 'Error desconocido');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Box p={3} maxWidth={800} mx="auto">
      <Typography variant="h7" component="h2" gutterBottom>
        Editar Cliente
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

      <Paper elevation={3} sx={{ p: 3, mb: 3 }}>
        <Typography variant="h6" gutterBottom>
          Buscar Cliente
        </Typography>
        <Box display="flex" gap={2} alignItems="center">
          <TextField
            label="ID del Cliente"
            type="number"
            value={id}
            onChange={e => setId(e.target.value)}
            required
            inputProps={{ min: 1 }}
            sx={{ maxWidth: 200 }}
            size="medium"
          />
          <Button
            variant="contained"
            startIcon={fetching ? <CircularProgress size={20} color="inherit" /> : <SearchIcon />}
            onClick={handleFetch}
            disabled={fetching || !id}
            color="primary"
          >
            {fetching ? 'Buscando...' : 'Buscar'}
          </Button>
        </Box>
      </Paper>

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
                  disabled={!id}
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
                  disabled={!id}
                />
              </Grid>
              <Grid item xs={12}>
                <TextField
                  fullWidth
                  label="Dirección"
                  value={direccion}
                  onChange={e => setDireccion(e.target.value)}
                  required
                  disabled={!id}
                />
              </Grid>
              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  label="Teléfono"
                  value={telefono}
                  onChange={e => setTelefono(e.target.value)}
                  required
                  disabled={!id}
                />
              </Grid>
              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  label="RFC"
                  value={rfc}
                  onChange={e => setRfc(e.target.value)}
                  required
                  disabled={!id}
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
                  disabled={!id}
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
              startIcon={loading ? <CircularProgress size={20} color="inherit" /> : <SaveIcon />}
              disabled={loading || !id}
              color="primary"
            >
              {loading ? 'Actualizando...' : 'Actualizar Cliente'}
            </Button>
          </CardActions>
        </form>
      </Card>
    </Box>
  );
}

export default EditaCliente;