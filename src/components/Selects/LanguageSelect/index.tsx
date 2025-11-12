import { useTranslation } from 'react-i18next'
import { MenuItem, Select, SelectChangeEvent } from '@mui/material'

const languages = ['en', 'ru']

export default function LanguageSelect() {
  const { i18n } = useTranslation()

  const handleChange = async (event: SelectChangeEvent) => {
    await i18n.changeLanguage(event.target.value as string)
  }

  return (
    <Select value={i18n.language} onChange={handleChange} sx={{ height: '40px' }}>
      {languages.map(el => (
        <MenuItem value={el} key={el}>
          {el}
        </MenuItem>
      ))}
    </Select>
  )
}
