import { useState, useEffect } from 'react';
import {
  Container,
  Box,
  Typography,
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
  Button,
  Select,
  MenuItem,
  FormControl,
  InputLabel,
  Chip,
  Alert,
  CircularProgress,
  TextField,
  TablePagination,
  Stack,
} from '@mui/material';
import {
  Edit as EditIcon,
  Delete as DeleteIcon,
  Search as SearchIcon,
  Clear as ClearIcon,
} from '@mui/icons-material';
import axiosInstance from '../lib/axios';
import { updateUserRoleSchema} from '../schemas/admin';
import { getApiErrorMessage } from '../lib/getApiErrorMessage';

interface User {
  id: string;
  username: string;
  email: string;
  role: string;
  created_at: string;
}

export default function Admin() {
  const [users, setUsers] = useState<User[]>([]);
  const [filteredUsers, setFilteredUsers] = useState<User[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editingUser, setEditingUser] = useState<User | null>(null);
  const [selectedRole, setSelectedRole] = useState<string>('');
  const [errors, setErrors] = useState('');
  const [apiError, setApiError] = useState('');

  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);

  const [searchTerm, setSearchTerm] = useState('');
  const [roleFilter, setRoleFilter] = useState<string>('all');

  useEffect(() => {
    fetchUsers();
  }, []);

  useEffect(() => {
    applyFilters();
  }, [users, searchTerm, roleFilter]);

  const applyFilters = () => {
    let filtered = [...users];

    if (searchTerm) {
      filtered = filtered.filter(
        (user) =>
          user.username.toLowerCase().includes(searchTerm.toLowerCase()) ||
          user.email.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    if (roleFilter !== 'all') {
      filtered = filtered.filter((user) => user.role === roleFilter);
    }

    setFilteredUsers(filtered);
    setPage(0);
  };

  const handleClearFilters = () => {
    setSearchTerm('');
    setRoleFilter('all');
  };

  const fetchUsers = async () => {
    try {
      const response = await axiosInstance.get<User[]>('/admin/users');
      setUsers(response.data);
    } catch (err: any) {
      setApiError(getApiErrorMessage(err, 'Erro ao carregar usuários'));
    } finally {
      setIsLoading(false);
    }
  };

  const handleOpenDialog = (user: User) => {
    setEditingUser(user);
    setSelectedRole(user.role);
    setErrors('');
    setApiError('');
    setDialogOpen(true);
  };

  const handleCloseDialog = () => {
    setDialogOpen(false);
    setEditingUser(null);
  };

  const handleUpdateRole = async () => {
    if (!editingUser) return;

    setErrors('');
    setApiError('');

    const validation = updateUserRoleSchema.safeParse({ role: selectedRole });
    if (!validation.success) {
      setErrors(validation.error.issues[0]?.message || 'Role inválida');
      return;
    }

    try {
      await axiosInstance.patch(`/admin/users/${editingUser.id}/role`, { role: selectedRole });
      fetchUsers();
      handleCloseDialog();
    } catch (err: any) {
      setApiError(getApiErrorMessage(err, 'Erro ao atualizar role do usuário'));
    }
  };

  const handleDeleteUser = async (id: string) => {
    if (!confirm('Tem certeza que deseja remover este usuário?')) return;

    try {
      await axiosInstance.delete(`/admin/users/${id}`);
      fetchUsers();
    } catch (err: any) {
      setApiError(getApiErrorMessage(err, 'Erro ao remover usuário'));
    }
  };

  const handleChangePage = (_event: unknown, newPage: number) => {
    setPage(newPage);
  };

  const handleChangeRowsPerPage = (event: React.ChangeEvent<HTMLInputElement>) => {
    setRowsPerPage(parseInt(event.target.value, 10));
    setPage(0);
  };

  const roleLabels: Record<string, string> = {
    employed: 'Funcionário',
    manager: 'Gerente',
    security_admin: 'Admin de Segurança',
  };

  const roleColors: Record<string, 'default' | 'primary' | 'secondary'> = {
    employed: 'default',
    manager: 'primary',
    security_admin: 'secondary',
  };

  if (isLoading) {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '80vh' }}>
        <CircularProgress sx={{ color: 'primary.main' }} />
      </Box>
    );
  }

  const paginatedUsers = filteredUsers.slice(
    page * rowsPerPage,
    page * rowsPerPage + rowsPerPage
  );

  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      <Box sx={{ mb: 5 }}>
        <Typography variant="h4" sx={{ fontWeight: 700, mb: 1 }}>
          Administração de Usuários
        </Typography>
        <Typography variant="body2" sx={{ color: 'text.secondary' }}>
          Gerencie roles e permissões dos usuários do sistema
        </Typography>
      </Box>

      {apiError && (
        <Alert severity="error" sx={{ mb: 3 }} onClose={() => setApiError('')}>
          {apiError}
        </Alert>
      )}

      <Paper sx={{ p: 3, mb: 3 }}>
        <Stack spacing={2}>
          <Box
            sx={{
              display: 'flex',
              flexDirection: { xs: 'column', md: 'row' },
              gap: 2,
              alignItems: { xs: 'stretch', md: 'center' },
            }}
          >
            <TextField
              fullWidth
              placeholder="Buscar por nome ou email"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              slotProps={{
                input: {
                  startAdornment: <SearchIcon sx={{ mr: 1, color: 'text.secondary' }} />,
                },
              }}
              sx={{ flex: { md: 2 } }}
            />
            <FormControl fullWidth sx={{ flex: { md: 1 } }}>
              <InputLabel>Filtrar por Role</InputLabel>
              <Select
                value={roleFilter}
                label="Filtrar por Role"
                onChange={(e) => setRoleFilter(e.target.value)}
              >
                <MenuItem value="all">Todas</MenuItem>
                <MenuItem value="employed">Funcionário</MenuItem>
                <MenuItem value="manager">Gerente</MenuItem>
                <MenuItem value="security_admin">Admin de Segurança</MenuItem>
              </Select>
            </FormControl>
            <Button
              variant="outlined"
              startIcon={<ClearIcon />}
              onClick={handleClearFilters}
              sx={{ 
                height: '56px',
                minWidth: { xs: '100%', md: '120px' },
              }}
            >
              Limpar
            </Button>
          </Box>
          <Box sx={{ display: 'flex', justifyContent: 'flex-end' }}>
            <Typography variant="body2" sx={{ color: 'text.secondary' }}>
              {filteredUsers.length} {filteredUsers.length === 1 ? 'usuário' : 'usuários'}
            </Typography>
          </Box>
        </Stack>
      </Paper>

      <TableContainer component={Paper}>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>Usuário</TableCell>
              <TableCell>Email</TableCell>
              <TableCell>Role</TableCell>
              <TableCell>Criado em</TableCell>
              <TableCell align="right">Ações</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {paginatedUsers.map((user) => (
              <TableRow key={user.id}>
                <TableCell>{user.username}</TableCell>
                <TableCell>{user.email}</TableCell>
                <TableCell>
                  <Chip
                    label={roleLabels[user.role] || user.role}
                    color={roleColors[user.role]}
                    size="small"
                  />
                </TableCell>
                <TableCell>
                  {new Date(user.created_at).toLocaleDateString('pt-BR')}
                </TableCell>
                <TableCell align="right">
                  <IconButton onClick={() => handleOpenDialog(user)} size="small">
                    <EditIcon />
                  </IconButton>
                  <IconButton onClick={() => handleDeleteUser(user.id)} size="small" color="error">
                    <DeleteIcon />
                  </IconButton>
                </TableCell>
              </TableRow>
            ))}
            {paginatedUsers.length === 0 && (
              <TableRow>
                <TableCell colSpan={5} align="center" sx={{ py: 4 }}>
                  <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                    {searchTerm || roleFilter !== 'all'
                      ? 'Nenhum usuário encontrado com os filtros aplicados'
                      : 'Nenhum usuário encontrado'}
                  </Typography>
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
        <TablePagination
          rowsPerPageOptions={[5, 10, 25, 50]}
          component="div"
          count={filteredUsers.length}
          rowsPerPage={rowsPerPage}
          page={page}
          onPageChange={handleChangePage}
          onRowsPerPageChange={handleChangeRowsPerPage}
          labelRowsPerPage="Linhas por página:"
          labelDisplayedRows={({ from, to, count }) => `${from}-${to} de ${count}`}
        />
      </TableContainer>

      <Dialog open={dialogOpen} onClose={handleCloseDialog} maxWidth="sm" fullWidth>
        <DialogTitle>Alterar Role do Usuário</DialogTitle>
        <DialogContent>
          <Box sx={{ pt: 2 }}>
            <Typography variant="body2" sx={{ mb: 2, color: 'text.secondary' }}>
              Usuário: <strong>{editingUser?.username}</strong>
            </Typography>

            <FormControl fullWidth error={!!errors}>
              <InputLabel>Role</InputLabel>
              <Select
                value={selectedRole}
                label="Role"
                onChange={(e) => setSelectedRole(e.target.value)}
              >
                <MenuItem value="employed">Funcionário</MenuItem>
                <MenuItem value="manager">Gerente</MenuItem>
                <MenuItem value="security_admin">Admin de Segurança</MenuItem>
              </Select>
              {errors && (
                <Typography variant="caption" sx={{ color: 'error.main', mt: 1 }}>
                  {errors}
                </Typography>
              )}
            </FormControl>
          </Box>
        </DialogContent>
        <DialogActions>
          <Button onClick={handleCloseDialog}>Cancelar</Button>
          <Button onClick={handleUpdateRole} variant="contained">
            Salvar
          </Button>
        </DialogActions>
      </Dialog>
    </Container>
  );
}
