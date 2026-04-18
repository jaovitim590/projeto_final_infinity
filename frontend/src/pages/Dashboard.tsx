import { useState, useEffect } from 'react';
import {
  Container,
  Box,
  Typography,
  Grid,
  Card,
  CardContent,
  CircularProgress,
  Alert,
} from '@mui/material';
import {
  Inventory as InventoryIcon,
  Category as CategoryIcon,
  CheckCircle as CheckCircleIcon,
  Build as BuildIcon,
  Cancel as CancelIcon,
} from '@mui/icons-material';
import axiosInstance from '../lib/axios';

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

interface DashboardStats {
  total: number;
  byCategory: Record<string, number>;
  byStatus: Record<string, number>;
}

export default function Dashboard() {
  const [stats, setStats] = useState<DashboardStats>({
    total: 0,
    byCategory: {},
    byStatus: {},
  });
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchResources();
  }, []);

  const fetchResources = async () => {
    try {
      const response = await axiosInstance.get<Resource[]>('/resources/');
      const resources = response.data;

      const byCategory: Record<string, number> = {};
      const byStatus: Record<string, number> = {};

      resources.forEach((resource) => {
        byCategory[resource.category] = (byCategory[resource.category] || 0) + 1;
        byStatus[resource.status] = (byStatus[resource.status] || 0) + 1;
      });

      setStats({
        total: resources.length,
        byCategory,
        byStatus,
      });
    } catch (err: any) {
      setError(err.response?.data?.message || 'Erro ao carregar dados do dashboard');
    } finally {
      setIsLoading(false);
    }
  };

  const categoryLabels: Record<string, string> = {
    equipment: 'Equipamentos',
    vehicle: 'Veículos',
    security_device: 'Dispositivos de Segurança',
  };

  const statusLabels: Record<string, string> = {
    active: 'Ativos',
    maintenance: 'Manutenção',
    inactive: 'Inativos',
  };

  const statusIcons: Record<string, React.ReactElement>= {
    active: <CheckCircleIcon sx={{ fontSize: 40, color: 'success.main' }} />,
    maintenance: <BuildIcon sx={{ fontSize: 40, color: 'warning.main' }} />,
    inactive: <CancelIcon sx={{ fontSize: 40, color: 'error.main' }} />,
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
      <Box sx={{ mb: 5 }}>
        <Typography variant="h4" sx={{ fontWeight: 700, mb: 1 }}>
          Dashboard de Controle
        </Typography>
        <Typography variant="body2" sx={{ color: 'text.secondary' }}>
          Visão geral de segurança, recursos e atividades das Indústrias Wayne
        </Typography>
      </Box>

      {error && (
        <Alert severity="error" sx={{ mb: 3 }}>
          {error}
        </Alert>
      )}

      <Grid container spacing={3}>
        <Grid size={12}>
          <Card
            sx={{
              bgcolor: 'rgba(253, 184, 19, 0.1)',
              border: '2px solid',
              borderColor: 'primary.main',
              boxShadow: '0 8px 32px rgba(253, 184, 19, 0.15)',
              position: 'relative',
              overflow: 'hidden',
              '&::before': {
                content: '""',
                position: 'absolute',
                top: 0,
                left: 0,
                right: 0,
                height: '4px',
                bgcolor: 'primary.main',
              },
            }}
          >
            <CardContent sx={{ p: 4 }}>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 3 }}>
                <Box
                  sx={{
                    p: 2,
                    borderRadius: 3,
                    bgcolor: 'primary.main',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <InventoryIcon sx={{ fontSize: 56, color: 'background.default' }} />
                </Box>
                <Box>
                  <Typography variant="h2" sx={{ fontWeight: 700, color: 'primary.main', mb: 0.5 }}>
                    {stats.total}
                  </Typography>
                  <Typography variant="h6" sx={{ color: 'text.primary', fontWeight: 500 }}>
                    Total de Recursos Registrados
                  </Typography>
                </Box>
              </Box>
            </CardContent>
          </Card>
        </Grid>

        <Grid size={12}>
          <Typography variant="h6" sx={{ mb: 2, fontWeight: 600 }}>
            Por Categoria
          </Typography>
          <Grid container spacing={2}>
            {Object.entries(stats.byCategory).map(([category, count]) => (
              <Grid size={{xs:12 ,md:4} }key={category}>
                <Card>
                  <CardContent>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                      <CategoryIcon sx={{ fontSize: 40, color: 'primary.main' }} />
                      <Box>
                        <Typography variant="h4" sx={{ fontWeight: 700 }}>
                          {count}
                        </Typography>
                        <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                          {categoryLabels[category] || category}
                        </Typography>
                      </Box>
                    </Box>
                  </CardContent>
                </Card>
              </Grid>
            ))}
          </Grid>
        </Grid>

        <Grid size={12}>
          <Typography variant="h6" sx={{ mb: 2, fontWeight: 600 }}>
            Por Status
          </Typography>
          <Grid container spacing={2}>
            {Object.entries(stats.byStatus).map(([status, count]) => (
              <Grid size={{xs: 12, md:4 }}key={status}>
                <Card>
                  <CardContent>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                      {statusIcons[status]}
                      <Box>
                        <Typography variant="h4" sx={{ fontWeight: 700 }}>
                          {count}
                        </Typography>
                        <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                          {statusLabels[status] || status}
                        </Typography>
                      </Box>
                    </Box>
                  </CardContent>
                </Card>
              </Grid>
            ))}
          </Grid>
        </Grid>
      </Grid>
    </Container>
  );
}
