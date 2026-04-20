import { useState, useEffect } from 'react';
import {
  Container,
  Box,
  Typography,
  Button,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  IconButton,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Select,
  MenuItem,
  FormControl,
  InputLabel,
  Chip,
  Alert,
  CircularProgress,
} from '@mui/material';
import {
  Add as AddIcon,
  Edit as EditIcon,
  Delete as DeleteIcon,
} from '@mui/icons-material';
import axiosInstance from '../lib/axios';
import { getApiErrorMessage } from '../lib/getApiErrorMessage';
import {
  createResourceSchema,
  updateResourceSchema,
  type CreateResourceFormData,
  type UpdateResourceFormData,
} from '../schemas/resource';
import { useAuth } from '../contexts/AuthContext';

interface Resource {
  id: number;
  name: string;
  category: string;
  status: string;
  serial_number: string;
  location: string;
  responsible_id: number;
  notes: string;
}

export default function Resources() {
  const [resources, setResources] = useState<Resource[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editingResource, setEditingResource] = useState<Resource | null>(null);
  const { user } = useAuth();
  const [formData, setFormData] = useState<CreateResourceFormData | UpdateResourceFormData>({

    name: '',
    category: 'equipment',
    serial_number: '',
    location: '',
    notes: '',
    responsible_id: undefined,
  });
  const [errors, setErrors] = useState<Partial<Record<string, string>>>({});
  const [apiError, setApiError] = useState('');

  useEffect(() => {
    fetchResources();
  }, []);

  const fetchResources = async () => {
    try {
      const response = await axiosInstance.get<Resource[]>('/resources/');
      setResources(response.data);
    } catch (err: any) {
      setApiError(getApiErrorMessage(err, 'Erro ao carregar recursos'));
    } finally {
      setIsLoading(false);
    }
  };

  const handleOpenDialog = (resource?: Resource) => {
    if (resource) {
      setEditingResource(resource);
      setFormData({
        name: resource.name,
        category: resource.category as 'equipment' | 'vehicle' | 'security_device',
        status: resource.status as 'active' | 'maintenance' | 'inactive',
        serial_number: resource.serial_number || '',
        location: resource.location || '',
        notes: resource.notes || '',
        responsible_id: resource.responsible_id || undefined,
      });
    } else {
      setEditingResource(null);
      setFormData({
        name: '',
        category: 'equipment',
        serial_number: '',
        location: '',
        notes: '',
        responsible_id: undefined,
      });
    }
    setErrors({});
    setApiError('');
    setDialogOpen(true);
  };

  const handleCloseDialog = () => {
    setDialogOpen(false);
    setEditingResource(null);
  };

  const handleSubmit = async () => {
  setErrors({});
  setApiError('');

  const schema = editingResource ? updateResourceSchema : createResourceSchema;
  const validation = schema.safeParse(formData);

  if (!validation.success) {
    const fieldErrors: Partial<Record<string, string>> = {};
    validation.error.issues.forEach((err) => {
      if (err.path[0]) {
        fieldErrors[err.path[0] as string] = err.message;
      }
    });
    setErrors(fieldErrors);
    return;
  }

  const payload = {
    ...formData,
    responsible_id: user?.id ? Number(user.id) : formData.responsible_id,
  };
  console.log(payload)

  try {
    if (editingResource) {
      await axiosInstance.patch(`/resources/${editingResource.id}`, payload);
    } else {
      await axiosInstance.post('/resources/', payload);
    }
    fetchResources();
    handleCloseDialog();
  } catch (err: any) {
    setApiError(getApiErrorMessage(err, 'Erro ao salvar recurso'));
  }
};

  const handleDelete = async (id: number) => {
    if (!confirm('Tem certeza que deseja remover este recurso?')) return;

    try {
      await axiosInstance.delete(`/resources/${id}`);
      fetchResources();
    } catch (err: any) {
      setApiError(getApiErrorMessage(err, 'Erro ao remover recurso'));
    }
  };

  const categoryLabels: Record<string, string> = {
    equipment: 'Equipamento',
    vehicle: 'Veículo',
    security_device: 'Disp. Segurança',
  };

  const statusColors: Record<string, 'success' | 'warning' | 'error'> = {
    active: 'success',
    maintenance: 'warning',
    inactive: 'error',
  };

  const statusLabels: Record<string, string> = {
    active: 'Ativo',
    maintenance: 'Manutenção',
    inactive: 'Inativo',
  };

  if (isLoading) {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '80vh' }}>
        <CircularProgress sx={{ color: 'primary.main' }} />
      </Box>
    );
  }

  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 4 }}>
        <Box>
          <Typography variant="h4" sx={{ fontWeight: 700, mb: 1 }}>
            Gerenciamento de Recursos
          </Typography>
          <Typography variant="body2" sx={{ color: 'text.secondary' }}>
            Equipamentos, veículos e dispositivos de segurança
          </Typography>
        </Box>
        <Button
          variant="contained"
          size="large"
          startIcon={<AddIcon />}
          onClick={() => handleOpenDialog()}
          sx={{
            boxShadow: '0 4px 12px rgba(253, 184, 19, 0.3)',
            '&:hover': {
              boxShadow: '0 6px 16px rgba(253, 184, 19, 0.4)',
            },
          }}
        >
          Adicionar Recurso
        </Button>
      </Box>

      {apiError && (
        <Alert severity="error" sx={{ mb: 3 }} onClose={() => setApiError('')}>
          {apiError}
        </Alert>
      )}

      <TableContainer component={Paper}>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>Nome</TableCell>
              <TableCell>Categoria</TableCell>
              <TableCell>Status</TableCell>
              <TableCell>Serial</TableCell>
              <TableCell>Localização</TableCell>
              <TableCell align="right">Ações</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {resources.map((resource) => (
              <TableRow key={resource.id}>
                <TableCell>{resource.name}</TableCell>
                <TableCell>{categoryLabels[resource.category]}</TableCell>
                <TableCell>
                  <Chip
                    label={statusLabels[resource.status]}
                    color={statusColors[resource.status]}
                    size="small"
                  />
                </TableCell>
                <TableCell>{resource.serial_number || '-'}</TableCell>
                <TableCell>{resource.location || '-'}</TableCell>
                <TableCell align="right">
                  <IconButton onClick={() => handleOpenDialog(resource)} size="small">
                    <EditIcon />
                  </IconButton>
                  <IconButton onClick={() => handleDelete(resource.id)} size="small" color="error">
                    <DeleteIcon />
                  </IconButton>
                </TableCell>
              </TableRow>
            ))}
            {resources.length === 0 && (
              <TableRow>
                <TableCell colSpan={6} align="center" sx={{ py: 4 }}>
                  <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                    Nenhum recurso cadastrado
                  </Typography>
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </TableContainer>

      <Dialog open={dialogOpen} onClose={handleCloseDialog} maxWidth="sm" fullWidth>
        <DialogTitle>
          {editingResource ? 'Editar Recurso' : 'Adicionar Recurso'}
        </DialogTitle>
        <DialogContent>
          <Box sx={{ pt: 2, display: 'flex', flexDirection: 'column', gap: 2 }}>
            <TextField
              fullWidth
              label="Nome"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              error={!!errors.name}
              helperText={errors.name}
            />

            <FormControl fullWidth error={!!errors.category}>
              <InputLabel>Categoria</InputLabel>
              <Select
                value={formData.category}
                label="Categoria"
                onChange={(e) => setFormData({ ...formData, category: e.target.value as any })}
              >
                <MenuItem value="equipment">Equipamento</MenuItem>
                <MenuItem value="vehicle">Veículo</MenuItem>
                <MenuItem value="security_device">Dispositivo de Segurança</MenuItem>
              </Select>
            </FormControl>

            {editingResource && (
              <FormControl fullWidth error={!!errors.status}>
                <InputLabel>Status</InputLabel>
                <Select
                  value={(formData as UpdateResourceFormData).status || 'active'}
                  label="Status"
                  onChange={(e) => setFormData({ ...formData, status: e.target.value as any })}
                >
                  <MenuItem value="active">Ativo</MenuItem>
                  <MenuItem value="maintenance">Manutenção</MenuItem>
                  <MenuItem value="inactive">Inativo</MenuItem>
                </Select>
              </FormControl>
            )}

            <TextField
              fullWidth
              label="Número Serial"
              value={formData.serial_number}
              onChange={(e) => setFormData({ ...formData, serial_number: e.target.value })}
              error={!!errors.serial_number}
              helperText={errors.serial_number}
            />

            <TextField
              fullWidth
              label="Localização"
              value={formData.location}
              onChange={(e) => setFormData({ ...formData, location: e.target.value })}
              error={!!errors.location}
              helperText={errors.location}
            />

            <TextField
              fullWidth
              label="Notas"
              multiline
              rows={3}
              value={formData.notes}
              onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
              error={!!errors.notes}
              helperText={errors.notes}
            />
          </Box>
        </DialogContent>
        <DialogActions>
          <Button onClick={handleCloseDialog}>Cancelar</Button>
          <Button onClick={handleSubmit} variant="contained">
            {editingResource ? 'Salvar' : 'Adicionar'}
          </Button>
        </DialogActions>
      </Dialog>
    </Container>
  );
}
