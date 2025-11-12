'use client'

import { ChangeEvent, FC, useEffect, useState } from 'react'
import { useTranslation } from 'react-i18next'
import {
  CircularProgress,
  FormControl,
  FormHelperText,
  IconButton,
  InputAdornment,
  InputLabel,
  List,
  ListItem,
  OutlinedInput,
  Tooltip
} from '@mui/material'
import EditIcon from '@mui/icons-material/Edit'
import AddIcon from '@mui/icons-material/Add'
import CloseIcon from '@mui/icons-material/Close'
import { ITaskChecklistItem } from '@/common/models/task'
import './styles.sass'

interface IProps {
  value: ITaskChecklistItem[]
  onChange: (value: ITaskChecklistItem[]) => void
  error: boolean
  helperText?: string
}

const ChecklistItems: FC<IProps> = ({ value, onChange, error, helperText }) => {
  const { t } = useTranslation()
  const [isEdit, setIsEdit] = useState(false)

  useEffect(() => {
    if (!value.length) {
      setIsEdit(true)
      onChange([{ label: '' }])
    }
  }, [value])

  const handleChange = (index: number) => (event: ChangeEvent<HTMLInputElement>) => {
    const editedArr = [...value]
    editedArr[index] = { ...editedArr[index], label: event.target.value }
    onChange(editedArr)
  }

  const handleDelete = (index: number) => {
    const editedArr = value.filter((_, i) => i !== index)
    onChange(editedArr)
  }

  return (
    <div className={`checklist ${error && 'error'}`}>
      <div className='checklist__header'>
        <h3>{t('task.modals.fields.items.checklist')}</h3>
        {isEdit ? (
          <div>
            <Tooltip title={t('modal.add')}>
              <IconButton aria-label='add' onClick={() => onChange([...value, { label: '' }])}>
                <AddIcon />
              </IconButton>
            </Tooltip>
            <Tooltip title={t('modal.close')}>
              <IconButton aria-label='close' onClick={() => setIsEdit(false)}>
                <CloseIcon />
              </IconButton>
            </Tooltip>
          </div>
        ) : (
          <Tooltip title={`${t('actions.edit')} ${t('task.modals.fields.items.checklist')}`}>
            <IconButton aria-label='edit' onClick={() => setIsEdit(true)}>
              <EditIcon />
            </IconButton>
          </Tooltip>
        )}
      </div>
      <div className='checklist__container'>
        {isEdit ? (
          <div className='checklist__container__inputs'>
            {value.map((el, i) => (
              <FormControl variant='outlined' key={i}>
                <InputLabel>{`${t('task.modals.fields.items.element')} #${i + 1}`}</InputLabel>
                <OutlinedInput
                  value={el.label}
                  onChange={handleChange(i)}
                  label={`${t('task.modals.fields.items.element')} #${i + 1}`}
                  error={error && (el.label.length < 2 || el.label.length > 50)}
                  endAdornment={
                    i ? (
                      <InputAdornment position='end'>
                        <IconButton aria-label='delete input' onClick={() => handleDelete(i)}>
                          <CloseIcon />
                        </IconButton>
                      </InputAdornment>
                    ) : (
                      <></>
                    )
                  }
                />
                {error && (
                  <FormHelperText>
                    {el.label.length < 2 && 'Item is too short'}
                    {el.label.length > 50 && 'Item is too long'}
                  </FormHelperText>
                )}
              </FormControl>
            ))}
          </div>
        ) : (
          <div className='checklist__container__list'>
            {value.map((el, i) => (
              <List key={i} sx={{ p: 0 }}>
                <ListItem sx={{ p: 0 }}>
                  <b>{i + 1}.</b>
                  <span> {el.label}</span>
                </ListItem>
              </List>
            ))}
          </div>
        )}
      </div>
      {error && <p className='checklist__error-text'>{helperText}</p>}
    </div>
  )
}

export default ChecklistItems
