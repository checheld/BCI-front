import * as React from 'react';
import { TextField, IconButton } from '@mui/material';
import SearchIcon from '@mui/icons-material/Search';
import ClearIcon from '@mui/icons-material/Close';
import * as styled from './SearchInputStyles';

type SearchInputProps = {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
};

const SearchInput = ({ value, onChange, placeholder }: SearchInputProps) => {
  const [hasValue, setHasValue] = React.useState(false);

  React.useEffect(() => {
    setHasValue(Boolean(value));
  }, [value]);

  return (
    <styled.SearchContainer>
      <TextField
        variant='outlined'
        size='small'
        placeholder={placeholder ?? 'Search...'}
        value={value}
        onChange={e => {
          onChange(e.target.value);
        }}
        InputProps={{
          startAdornment: <SearchIcon />,
          endAdornment: hasValue && (
            <IconButton onClick={() => {
              onChange('');
            }}>
              <ClearIcon />
            </IconButton>
          ),
        }}
        sx={{
          width: '100%',
          borderRadius: '8px',
          '& .MuiOutlinedInput-root': {},
        }}
      />
    </styled.SearchContainer>
  );
};

export default SearchInput;
