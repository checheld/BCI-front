import * as React from 'react';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import CardContent from '@mui/material/CardContent';
import {
  CircularProgress,
} from '@mui/material';
import CardActions from '@mui/material/CardActions';
import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import { type IcompanyDetails } from '@/services/api/company/company.types';
import api from '@/services/api/admin';
import withBeforeAuth from '@/services/hoc/withBeforeAuth';

type IuserDetails = {
  companyData: IcompanyDetails;
};

const UserDetails = ({ companyData }: IuserDetails) => {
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
    const companyObject = {
      name: companyData.name,
      description: companyData.description,
      timezone: companyData.timezone,
      phoneNumber: companyData.phoneNumber,
    };

    try {
      // await api.auth.post.signup({
      //   email,
      //   password,
      //   username,
      //   company: companyObject,
      // });

      router.push('/login');
    } catch (error) {
      console.error('Signup failed:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const isButtonDisabled = isLoading || !formData.username.trim() || !formData.email.trim() || !formData.password;

  return (
    <form onSubmit={handleSubmit}>
      <CardContent sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
        <TextField
          id='username'
          name='username'
          label='Username'
          size='small'
          placeholder='johndoe'
          value={formData.username}
          onChange={handleChange}
          disabled={isLoading}
          error={Boolean(errors.username)}
          helperText={errors.username}
          fullWidth
          required
        />
        <TextField
          id='email'
          name='email'
          type='email'
          label='Email'
          size='small'
          placeholder='john@example.com'
          value={formData.email}
          onChange={handleChange}
          disabled={isLoading}
          error={Boolean(errors.email)}
          helperText={errors.email}
          fullWidth
          required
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
          required
        />
      </CardContent>
      <CardActions sx={{ justifyContent: 'center', padding: '0 1.6rem 2rem 1.6rem' }}>
        <Button type='submit' variant='contained' disabled={isButtonDisabled} fullWidth>
          {isLoading ? <CircularProgress /> : 'Sign up'}
        </Button>
      </CardActions>
    </form>
  );
};

export default withBeforeAuth(UserDetails);
