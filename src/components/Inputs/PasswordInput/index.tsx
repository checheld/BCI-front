'use client'

import { FC, useState } from 'react'
import {
  FormControl,
  FormHelperText,
  IconButton,
  InputAdornment,
  InputLabel,
  OutlinedInput
} from '@mui/material'
import Visibility from '@mui/icons-material/Visibility'
import VisibilityOff from '@mui/icons-material/VisibilityOff'

interface IProps {
  value: string
  onChange: (value: string) => void
  label: string
  error?: string
}

const PasswordInput: FC<IProps> = ({ value, onChange, label, error }) => {
  const [showPassword, setShowPassword] = useState(false)

  const handleMouseDownPassword = (event: React.MouseEvent<HTMLButtonElement>) => {
    event.preventDefault()
  }

  const handleMouseUpPassword = (event: React.MouseEvent<HTMLButtonElement>) => {
    event.preventDefault()
  }

  return (
    <FormControl variant='outlined'>
      <InputLabel htmlFor='outlined-adornment-password'>{label}</InputLabel>
      <OutlinedInput
        value={value}
        onChange={e => onChange(e.target.value)}
        id='outlined-adornment-password'
        type={showPassword ? 'text' : 'password'}
        endAdornment={
          <InputAdornment position='end'>
            <IconButton
              aria-label={showPassword ? 'hide the password' : 'display the password'}
              onClick={() => setShowPassword(!showPassword)}
              onMouseDown={handleMouseDownPassword}
              onMouseUp={handleMouseUpPassword}
              edge='end'
            >
              {showPassword ? <VisibilityOff /> : <Visibility />}
            </IconButton>
          </InputAdornment>
        }
        label={label}
        error={!!error}
      />
      <FormHelperText>{error}</FormHelperText>
    </FormControl>
  )
}

export default PasswordInput
