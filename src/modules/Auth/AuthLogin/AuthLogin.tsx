import * as React from 'react';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Container from '@mui/material/Container';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import {
  CircularProgress,
  Typography,
  Box,
  Link,
} from '@mui/material';
import CardActions from '@mui/material/CardActions';
import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import api from '@/services/api/admin';
import withBeforeAuth from '@/services/hoc/withBeforeAuth';
import PageContainer from '@/components/PageContainer';
import MpStorage from '@/services/LocalStorage';
import { Spacer } from '@/components/Spacer/SpacerStyles';
import { useAdminStore } from '@/services/store/adminStore/AdminStoreContext';
import { MpInstances } from '@/services/api/RequestAxios/RequestAxiosPublic';

const AuthLogin = () => {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);
  const [formData, setFormData] = useState({
    email: '',
    password: '',
  });
  const [errors, setErrors] = useState({
    email: '',
    password: '',
  });
  const { setUser } = useAdminStore();

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));

    if (errors[name as keyof typeof errors]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const validateForm = () => {
    let valid = true;
    const newErrors = { ...errors };

    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
      valid = false;
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Email is invalid';
      valid = false;
    }

    if (!formData.password) {
      newErrors.password = 'Password is required';
      valid = false;
    } else if (formData.password.length < 8) {
      newErrors.password = 'Password must be at least 8 characters';
      valid = false;
    }

    setErrors(newErrors);
    return valid;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) {
      return;
    }

    setIsLoading(true);
    const { email, password } = formData;
    try {
      const { token } = await api.auth.post.login({ email, password });
      MpStorage.saveCacheAuthenticate({ token });

      router.push('/employees');
    } catch (error) {
      console.error('Signup failed:', error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <PageContainer>
      <Box
        sx={{
          height: '100%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <Box sx={{ position: 'relative' }}>
          <Typography
            variant='h4'
            sx={{
              position: 'absolute',
              top: '-7.2rem',
              left: '50%',
              transform: 'translateX(-50%)',
            }}
          >
            Log in
          </Typography>
          <Container maxWidth='sm' sx={{ width: '50rem' }}>
            <Card>
              <form onSubmit={handleSubmit}>
                <CardContent sx={{ display: 'flex', flexDirection: 'column', gap: '2.8rem' }}>
                  <TextField
                    id='email'
                    name='email'
                    type='email'
                    label='Email'
                    size='small'
                    placeholder='john@doe.com'
                    value={formData.email}
                    onChange={handleChange}
                    disabled={isLoading}
                    error={Boolean(errors.email)}
                    helperText={errors.email}
                    variant='outlined'
                    fullWidth
                  />
                  <TextField
                    id='password'
                    name='password'
                    type='password'
                    label='Password'
                    size='small'
                    placeholder='••••••••'
                    value={formData.password}
                    onChange={handleChange}
                    disabled={isLoading}
                    error={Boolean(errors.password)}
                    helperText={errors.password}
                    fullWidth
                  />
                </CardContent>
                <CardActions sx={{ justifyContent: 'center', padding: '0 1.6rem 2rem 1.6rem' }}>
                  <Button type='submit' variant='contained' disabled={isLoading} fullWidth>
                    {isLoading ? <CircularProgress /> : 'Log in'}
                  </Button>
                </CardActions>
              </form>
              <Typography variant='body2' sx={{ ml: '1.2rem' }}>
                Don't have an account? <Link href='/signup'>Sign up</Link>
              </Typography>
              <Spacer size='m' />
            </Card>
          </Container>
        </Box>
      </Box>
    </PageContainer>
  );
};

export default withBeforeAuth(AuthLogin);
