import * as React from 'react';
import { useState } from 'react';
import CardContent from '@mui/material/CardContent';
import {
  Autocomplete,
  Typography,
} from '@mui/material';
import CardActions from '@mui/material/CardActions';
import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import { type IcompanyDetails } from '@/services/api/company/company.types';
import withBeforeAuth from '@/services/hoc/withBeforeAuth';
import { gmtOptions } from '@/services/utils/timezonesList';

type IcompanyInfo = {
  setFormStep: React.Dispatch<React.SetStateAction<number>>;
  setCompanyData: React.Dispatch<React.SetStateAction<IcompanyDetails>>;
  companyData: IcompanyDetails;
};

const CompanyInfo = ({ setFormStep, companyData, setCompanyData }: IcompanyInfo) => {
  const [errors, setErrors] = useState({
    name: '',
    description: '',
    timezone: '',
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setCompanyData(prev => ({ ...prev, [name]: value }));

    // clear error when user types
    if (errors[name as keyof typeof errors]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const isButtonDisabled = !companyData.name.trim() || !gmtOptions.some(option => option.value === companyData.timezone?.trim());

  const moveToNextStep = () => {
    setFormStep(2);
  };

  return (
    <>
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
          value={companyData.name}
          onChange={handleChange}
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
          value={companyData.description}
          onChange={handleChange}
          error={Boolean(errors.description)}
          helperText={errors.description}
          fullWidth
        />
        <Autocomplete
          options={gmtOptions}
          getOptionLabel={(option) => option.label}
          value={gmtOptions.find(option => option.value === companyData.timezone) || null}
          onChange={(_, newValue) => {
            setCompanyData(prev => ({ ...prev, timezone: newValue?.value || '' }));
            setErrors(prev => ({ ...prev, timezone: '' }));
          }}
          renderInput={(params) => (
            <TextField
              {...params}
              label='Timezone'
              placeholder='Select a timezone'
              size='small'
              required
              error={Boolean(errors.timezone)}
              helperText={errors.timezone}
              fullWidth
            />
          )}
        />
      </CardContent>
      <CardActions sx={{ justifyContent: 'center', padding: '0 1.6rem 2rem 1.6rem' }}>
        <Button type='submit' variant='contained' disabled={isButtonDisabled} fullWidth onClick={moveToNextStep}>
          Next step
        </Button>
      </CardActions>
    </>
  );
};

export default withBeforeAuth(CompanyInfo);