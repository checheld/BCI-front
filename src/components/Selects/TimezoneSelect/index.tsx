import { FC } from 'react'
import { FormControl, FormHelperText, InputLabel, MenuItem, Select } from '@mui/material'
import { gmtOptions } from '@/common/data/timezonesList'

interface IProps {
  value: string
  setValue: (value: string) => void
  label: string
  error?: string
}

const TimezoneSelect: FC<IProps> = ({ value, setValue, label, error }) => {
  return (
    <FormControl error={!!error}>
      <InputLabel id='select-label' htmlFor='uncontrolled-native'>
        {label}
      </InputLabel>
      <Select
        labelId='select-label'
        id='select'
        value={value}
        label={label}
        onChange={e => setValue(e.target.value)}
      >
        {gmtOptions.map(el => (
          <MenuItem value={el.value} key={el.value}>
            {el.label}
          </MenuItem>
        ))}
      </Select>
      <FormHelperText>{error}</FormHelperText>
    </FormControl>
  )
}

export default TimezoneSelect
