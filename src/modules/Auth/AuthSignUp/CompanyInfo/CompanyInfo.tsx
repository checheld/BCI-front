import * as React from 'react';
import { useState } from 'react';
import CardContent from '@mui/material/CardContent';
import {
  Autocomplete,
  CircularProgress,
  Typography,
} from '@mui/material';
import CardActions from '@mui/material/CardActions';
import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import api from '@/services/api/admin';
import withBeforeAuth from '@/services/hoc/withBeforeAuth';
import { gmtOptions } from '@/services/utils/timezonesList';

type IcompanyInfo = {
  setFormStep: React.Dispatch<React.SetStateAction<number>>;
};

const CompanyInfo = ({ setFormStep }: IcompanyInfo) => {
  const [isLoading, setIsLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    timezone: '',
  });
  const [errors, setErrors] = useState({
    name: '',
    description: '',
    timezone: '',
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));

    // clear error when user types
    if (errors[name as keyof typeof errors]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    setIsLoading(true);

    const { name, description, timezone } = formData;
    try {
      await api.company.post.create({
        name,
        description,
        timezone,
      });

      setFormStep(2);
    } catch (error) {
      console.error('Company creation failed:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const isButtonDisabled = isLoading || !formData.name.trim() || !gmtOptions.includes(formData.timezone.trim());

  console.log(gmtOptions.includes(formData.timezone.trim()));

  return (
    <form onSubmit={handleSubmit}>
      <CardContent sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
        <Typography variant='h6' textAlign='center'>
          Company details
        </Typography>
        <TextField
          id='name'
          name='name'
          label='Name'
          size='small'
          placeholder='Example Inc.'
          required
          value={formData.name}
          onChange={handleChange}
          disabled={isLoading}
          error={Boolean(errors.name)}
          helperText={errors.name}
          fullWidth
        />
        <TextField
          id='description'
          name='description'
          label='Description'
          size='small'
          placeholder='Example Inc. is a company that does things.'
          value={formData.description}
          onChange={handleChange}
          disabled={isLoading}
          error={Boolean(errors.description)}
          helperText={errors.description}
          fullWidth
        />
        <Autocomplete
          freeSolo
          options={gmtOptions}
          value={formData.timezone}
          onInputChange={(_, newInputValue) => {
            setFormData(prev => ({ ...prev, timezone: newInputValue }));
            if (errors.timezone) {
              setErrors(prev => ({ ...prev, timezone: '' }));
            }
          }}
          renderInput={params => (
            <TextField
              {...params}
              label='Timezone'
              placeholder='e.g., America/New_York'
              size='small'
              required
              error={Boolean(errors.timezone)}
              helperText={errors.timezone}
              disabled={isLoading}
              fullWidth
            />
          )}
        />
      </CardContent>
      <CardActions sx={{ justifyContent: 'center', padding: '0 1.6rem 2rem 1.6rem' }}>
        <Button type='submit' variant='contained' disabled={isButtonDisabled} fullWidth>
          {isLoading ? <CircularProgress /> : 'Next step'}
        </Button>
      </CardActions>
    </form>
  );
};

export default withBeforeAuth(CompanyInfo);
