import { FC } from 'react';
import {
  defaultCountries,
  FlagImage,
  parseCountry,
  usePhoneInput,
} from 'react-international-phone';
import {
  FormHelperText,
  InputAdornment,
  MenuItem,
  Select,
  TextField,
  Typography,
} from '@mui/material';
import 'react-international-phone/style.css';

interface IProps {
  value: string;
  onChange: (value: string) => void;
  error?: string;
}

const PhoneNumberInput: FC<IProps> = ({ value, onChange, error }) => {

  console.log("🚀 ~ PhoneNumberInput ~ value:", value)

  
  const { inputValue, handlePhoneValueChange, inputRef, country, setCountry } =
    usePhoneInput({
      defaultCountry: 'us',
      value,
      countries: defaultCountries,
      onChange: (data) => {
        const formattedPhoneNumber = data.phone.slice(1, 16);
        onChange(formattedPhoneNumber);
      },
    });

  return (
    <div>
      <TextField
        label='WhatsApp number'
        placeholder='WhatsApp number'
        value={inputValue}
        onChange={handlePhoneValueChange}
        type='tel'
        inputRef={inputRef}
        error={!!error}
        sx={{ width: '100%' }}
        InputProps={{
          startAdornment: (
            <InputAdornment position='start'>
              <Select
                MenuProps={{
                  style: {
                    height: '300px',
                    width: '360px',
                    top: '10px',
                    left: '-34px',
                  },
                  transformOrigin: {
                    vertical: 'top',
                    horizontal: 'left',
                  },
                }}
                sx={{
                  width: 'max-content',
                  fieldset: {
                    display: 'none',
                  },
                  '&.Mui-focused:has(div[aria-expanded="false"])': {
                    fieldset: {
                      display: 'block',
                    },
                  },
                  '.MuiSelect-select': {
                    padding: '8px',
                    paddingRight: '24px !important',
                  },
                  svg: {
                    right: 0,
                  },
                }}
                value={country.iso2}
                onChange={(e) => setCountry(e.target.value)}
                renderValue={(value) => (
                  <FlagImage iso2={value} style={{ display: 'flex' }} />
                )}
              >
                {defaultCountries.map((c) => {
                  const country = parseCountry(c);
                  return (
                    <MenuItem key={country.iso2} value={country.iso2}>
                      <FlagImage
                        iso2={country.iso2}
                        style={{ marginRight: '8px' }}
                      />
                      <Typography marginRight='8px'>{country.name}</Typography>
                      <Typography color='gray'>+{country.dialCode}</Typography>
                    </MenuItem>
                  );
                })}
              </Select>
            </InputAdornment>
          ),
        }}
      />
      {error && (
        <FormHelperText error sx={{ marginLeft: 0 }}>
          {error}
        </FormHelperText>
      )}
    </div>
  );
};

export default PhoneNumberInput;
