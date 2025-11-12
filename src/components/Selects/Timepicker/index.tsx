import { FC } from 'react'
import { parseISO } from 'date-fns'
import { TimePicker } from '@mui/x-date-pickers/TimePicker'
import { PickerValue } from '@mui/x-date-pickers/internals'

interface IProps {
  value: Date
  setValue: (value: PickerValue) => void
  label: string
  defaultDate: string
  error?: string
}

const Timepicker: FC<IProps> = ({ value, setValue, label, defaultDate, error }) => {
  return (
    <TimePicker
      label={label}
      openTo='minutes'
      defaultValue={parseISO(defaultDate)}
      value={value ?? parseISO(defaultDate)}
      onChange={setValue}
      slotProps={{
        textField: {
          error: !!error,
          helperText: error
        }
      }}
    />
  )
}

export default Timepicker
