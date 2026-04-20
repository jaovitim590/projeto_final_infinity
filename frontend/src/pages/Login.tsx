import { useState } from 'react';
import { useNavigate, Link as RouterLink } from 'react-router';
import {
  Container,
  Box,
  Card,
  CardContent,
  TextField,
  Button,
  Typography,
  Alert,
  Link,
} from '@mui/material';
import { useAuth } from '../contexts/AuthContext';
import axiosInstance from '../lib/axios';
import { loginSchema, type LoginFormData } from '../schemas/auth';
import { getApiErrorMessage } from '../lib/getApiErrorMessage';

export default function Login() {
  const navigate = useNavigate();
  const { login } = useAuth();
  const [formData, setFormData] = useState<LoginFormData>({
    email: '',
    password: '',
  });
  const [errors, setErrors] = useState<Partial<Record<keyof LoginFormData, string>>>({});
  const [apiError, setApiError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrors({});
    setApiError('');

    const validation = loginSchema.safeParse(formData);
    if (!validation.success) {
      const fieldErrors: Partial<Record<keyof LoginFormData, string>> = {};
      validation.error.issues.forEach((err) => {
        if (err.path[0]) {
          fieldErrors[err.path[0] as keyof LoginFormData] = err.message;
        }
      });
      setErrors(fieldErrors);
      return;
    }

    setIsLoading(true);
    try {
      const response = await axiosInstance.post('/users/login', formData);
      await login(response.data.access_token);
      navigate('/dashboard');
    } catch (error: any) {
      setApiError(getApiErrorMessage(error, 'Falha no login. Verifique suas credenciais.'));
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Box
      sx={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        bgcolor: 'background.default',
        backgroundImage: `
          radial-gradient(circle at 20% 50%, rgba(253, 184, 19, 0.08) 0%, transparent 50%),
          radial-gradient(circle at 80% 80%, rgba(253, 184, 19, 0.05) 0%, transparent 50%)
        `,
        position: 'relative',
        '&::before': {
          content: '""',
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          height: '4px',
          background: 'linear-gradient(90deg, transparent, #FDB813, transparent)',
        },
      }}
    >
      <Container maxWidth="sm">
        <Box sx={{ textAlign: 'center', mb: 5 }}>
          <Box
            sx={{
              display: 'inline-block',
              p: 2,
              mb: 2,
              borderRadius: 2,
              bgcolor: 'rgba(253, 184, 19, 0.1)',
              border: '1px solid',
              borderColor: 'primary.main',
            }}
          >
            <Typography variant="h3" sx={{ color: 'primary.main', fontWeight: 700, letterSpacing: '0.1em' }}>
              W
            </Typography>
          </Box>
          <Typography variant="h4" sx={{ color: 'primary.main', fontWeight: 700, mb: 1, letterSpacing: '-0.02em' }}>
            WAYNE INDUSTRIES
          </Typography>
          <Typography variant="body1" sx={{ color: 'text.secondary' }}>
            Sistema Interno de Gerenciamento de Segurança
          </Typography>
        </Box>

        <Card sx={{ boxShadow: '0 8px 32px rgba(253, 184, 19, 0.1)' }}>
          <CardContent sx={{ p: 4 }}>
            <Typography variant="h5" sx={{ mb: 1, fontWeight: 600 }}>
              Bem-vindo de volta
            </Typography>
            <Typography variant="body2" sx={{ mb: 3, color: 'text.secondary' }}>
              Faça login para acessar o sistema
            </Typography>

            {apiError && (
              <Alert severity="error" sx={{ mb: 3 }}>
                {apiError}
              </Alert>
            )}

            <form onSubmit={handleSubmit}>
              <TextField
                fullWidth
                label="Email"
                type="email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                error={!!errors.email}
                helperText={errors.email}
                sx={{ mb: 2 }}
              />

              <TextField
                fullWidth
                label="Senha"
                type="password"
                value={formData.password}
                onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                error={!!errors.password}
                helperText={errors.password}
                sx={{ mb: 3 }}
              />

              <Button
                fullWidth
                type="submit"
                variant="contained"
                size="large"
                disabled={isLoading}
                sx={{ mb: 2 }}
              >
                {isLoading ? 'Entrando...' : 'Entrar'}
              </Button>

              <Box sx={{ textAlign: 'center' }}>
                <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                  Não tem uma conta?{' '}
                  <Link component={RouterLink} to="/register" sx={{ color: 'primary.main' }}>
                    Registre-se
                  </Link>
                </Typography>
              </Box>
            </form>
          </CardContent>
        </Card>
      </Container>
    </Box>
  );
}
