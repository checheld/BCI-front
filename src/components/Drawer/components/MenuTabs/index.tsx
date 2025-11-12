'use client'

import { FC, useState } from 'react'
import { useRouter } from 'next/navigation'
import { useTranslation } from 'react-i18next'
import { List, ListItem, ListItemButton, ListItemIcon, ListItemText } from '@mui/material'
import { links } from '../index'

interface IProps {
  open: boolean
}

const MenuTabs: FC<IProps> = ({ open }) => {
  const router = useRouter()
  const { t } = useTranslation()
  const [index, setIndex] = useState(0)

  const handleClick = (index: number, path: string) => {
    setIndex(index)
    router.push(path)
  }

  return (
    <List>
      {links.map((el, i) => (
        <ListItem key={el.label} disablePadding>
          <ListItemButton selected={i === index} onClick={() => handleClick(i, el.path)}>
            <ListItemIcon className={`drawer__list-item ${open && 'open'}`}>{el.icon}</ListItemIcon>
            <ListItemText
              primary={t(el.label)}
              className={`drawer__list-item__text ${open ? 'open' : 'close'}`}
            />
          </ListItemButton>
        </ListItem>
      ))}
    </List>
  )
}

export default MenuTabs
