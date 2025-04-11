import * as React from 'react';
import * as styled from './TimeFilterStyle';

type FilterOption = '' | 'Today' | 'Weekly' | 'Monthly';

type TimeFilterProps = {
  selectedFilter: FilterOption;
  onChange: (filter: FilterOption) => void;
};

const TimeFilter = ({ selectedFilter, onChange }: TimeFilterProps) => {
  const handleFilterChange = (filter: FilterOption) => {
    onChange(filter);
  };

  return (
    <div style={{ display: 'flex', gap: '0.8rem' }}>
      <styled.StyledButton
        variant='text'
        onClick={() => {
          handleFilterChange('Today');
        }}
        $isActive={selectedFilter === 'Today'}
      >
        Today
      </styled.StyledButton>
      <styled.StyledButton
        variant='text'
        onClick={() => {
          handleFilterChange('Weekly');
        }}
        $isActive={selectedFilter === 'Weekly'}
      >
        Weekly
      </styled.StyledButton>
      <styled.StyledButton
        variant='text'
        onClick={() => {
          handleFilterChange('Monthly');
        }}
        $isActive={selectedFilter === 'Monthly'}
      >
        Monthly
      </styled.StyledButton>
    </div>
  );
};

export default TimeFilter;
