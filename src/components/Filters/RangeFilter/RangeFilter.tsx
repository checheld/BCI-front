import * as React from 'react';
import { TextField, Button } from '@mui/material';
import { format } from 'date-fns';
import * as styled from './RangeFilterStyles';

type RangeFilterProps = {
  onFilterSubmit: (startDate: string, endDate: string) => void;
};

const RangeFilter = ({ onFilterSubmit }: RangeFilterProps) => {
  const [startDate, setStartDate] = React.useState('');
  const [endDate, setEndDate] = React.useState('');

  const todayFormatted = format(new Date(), 'yyyy-MM-dd');

  const handleStartDateChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newStartDate = e.target.value;
    setStartDate(newStartDate);
    if (endDate && newStartDate > endDate) {
      setEndDate(newStartDate);
    }
  };

  const handleEndDateChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newEndDate = e.target.value;
    setEndDate(newEndDate);
    if (startDate && newEndDate < startDate) {
      setStartDate(newEndDate);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onFilterSubmit(startDate, endDate);
  };

  return (
    <styled.FilterContainer>
      <form onSubmit={handleSubmit}>
        <styled.DatePickerContainer>
          <TextField
            label='Start date'
            type='date'
            value={startDate}
            onChange={handleStartDateChange}
            InputLabelProps={{ shrink: true }}
            fullWidth
            variant='outlined'
            sx={{ mb: '2rem' }}
            inputProps={{ max: todayFormatted }}
          />
          <TextField
            label='End date'
            type='date'
            value={endDate}
            onChange={handleEndDateChange}
            InputLabelProps={{ shrink: true }}
            fullWidth
            variant='outlined'
            sx={{ mb: '2rem' }}
            inputProps={{ max: todayFormatted, min: startDate }}
          />
        </styled.DatePickerContainer>
        <Button
          type='submit'
          variant='contained'
          fullWidth
          sx={{ mb: '2rem' }}
        >
          Filter apply
        </Button>
      </form>
    </styled.FilterContainer>
  );
};

export default RangeFilter;
