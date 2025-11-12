import { FC } from 'react'
import { FormControl, FormHelperText, InputLabel, MenuItem, Select } from '@mui/material'
import { IEmployeeFetch } from '@/common/models/employee'

interface IProps {
  value: string
  setValue: (value: string) => void
  label: string
  array: IEmployeeFetch[]
  error?: string
}

const SelectById: FC<IProps> = ({ value, setValue, label, array, error }) => {
  return (
    <FormControl error={!!error}>
      <InputLabel id='label'>{label}</InputLabel>
      <Select labelId='label' value={value} label={label} onChange={e => setValue(e.target.value)}>
        {array.map(el => (
          <MenuItem key={el.id} value={el.id}>
            {el.firstName} {el.lastName}
          </MenuItem>
        ))}
      </Select>
      <FormHelperText>{error}</FormHelperText>
    </FormControl>
  )
}

export default SelectById
