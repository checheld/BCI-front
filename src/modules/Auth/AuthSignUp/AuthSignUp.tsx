import * as React from 'react';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Container from '@mui/material/Container';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import { CircularProgress } from '@mui/material';
import CardActions from '@mui/material/CardActions';
import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import api from '@/services/api/admin';
import withBeforeAuth from '@/services/hoc/withBeforeAuth';
import PageContainer from '@/components/PageContainer';

const AuthSignUp = () => {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);
  const [formData, setFormData] = useState({
    username: '',
    email: '',
    password: '',
  });
  const [errors, setErrors] = useState({
    username: '',
    email: '',
    password: '',
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));

    // clear error when user types
    if (errors[name as keyof typeof errors]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const validateForm = () => {
    let valid = true;
    const newErrors = { ...errors };

    if (!formData.username.trim()) {
      newErrors.username = 'Username is required';
      valid = false;
    }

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

    const { username, email, password } = formData;
    try {
      await api.auth.post.signup({
        email,
        password,
        username,
      });

      router.push('/login');
    } catch (error) {
      console.error('Signup failed:', error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <PageContainer>
      <Container maxWidth='sm' sx={{ mt: 8 }}>
        <Card>
          <form onSubmit={handleSubmit}>
            <CardContent sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
              <TextField
                id='username'
                name='username'
                label='Username'
                placeholder='johndoe'
                value={formData.username}
                onChange={handleChange}
                disabled={isLoading}
                error={Boolean(errors.username)}
                helperText={errors.username}
                fullWidth
              />
              <TextField
                id='email'
                name='email'
                type='email'
                label='Email'
                placeholder='john@example.com'
                value={formData.email}
                onChange={handleChange}
                disabled={isLoading}
                error={Boolean(errors.email)}
                helperText={errors.email}
                fullWidth
              />
              <TextField
                id='password'
                name='password'
                type='password'
                label='Password'
                placeholder='••••••••'
                value={formData.password}
                onChange={handleChange}
                disabled={isLoading}
                error={Boolean(errors.password)}
                helperText={errors.password}
                fullWidth
              />
            </CardContent>
            <CardActions sx={{ justifyContent: 'center', pb: 2 }}>
              <Button type='submit' variant='contained' disabled={isLoading} fullWidth>
                {isLoading ? <CircularProgress /> : 'Sign up'}
              </Button>
            </CardActions>
          </form>
        </Card>
      </Container>
    </PageContainer>
  );
};

export default withBeforeAuth(AuthSignUp);
