'use client'

import { FC, useEffect, useState } from 'react'
import { IconButton, Menu, MenuItem } from '@mui/material'
import MoreHorizIcon from '@mui/icons-material/MoreHoriz'
import ChatBubbleOutlineIcon from '@mui/icons-material/ChatBubbleOutline'
import DeleteOutlineIcon from '@mui/icons-material/DeleteOutline'
import QueueIcon from '@mui/icons-material/QueueOutlined'
import DashboardIcon from '@mui/icons-material/DashboardOutlined'
import AddIcon from '@mui/icons-material/AddOutlined'
import EditIcon from '@mui/icons-material/EditOutlined'
import ShiftModal from '../../ShiftModal'
import DeleteModal from '@/components/Modals/Delete'
import { useShiftStore } from '@/app/shifts/store'
import { IShiftFetch } from '@/common/models/shift'
import './styles.sass'

interface IProps {
  shift: IShiftFetch
}

const ShiftCardMenu: FC<IProps> = ({ shift }) => {
  const { result, deleteShift, copyShift } = useShiftStore()
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null)
  const [openEdit, setOpenEdit] = useState(false)
  const [openDelete, setOpenDelete] = useState(false)

  useEffect(() => {
    if (result.delete) setOpenDelete(false)
  }, [result])

  const handleClick = () => {
    setAnchorEl(null)
  }

  const handleEdit = () => {
    setAnchorEl(null)
    setOpenEdit(true)
  }

  const handleDelete = () => {
    setAnchorEl(null)
    setOpenDelete(true)
  }

  const handleCopy = () => {
    setAnchorEl(null)
    copyShift(shift)
  }

  const handleOpenWhatsApp = () => {
    setAnchorEl(null)
    // if (employerId.phone_number) {
    //   const whatsappUrl = `https://wa.me/${employee_id.phone_number}`
    //   window.open(whatsappUrl, '_blank', 'noopener,noreferrer')
    // }
  }

  const menuItems = [
    {
      title: 'Chat',
      icon: <ChatBubbleOutlineIcon />,
      onClick: handleOpenWhatsApp
    },
    {
      title: 'Add task',
      icon: <AddIcon />,
      onClick: handleClick
    },
    {
      title: 'Copy',
      icon: <QueueIcon />,
      onClick: handleCopy
    },
    {
      title: 'Edit',
      icon: <EditIcon />,
      onClick: handleEdit
    },
    {
      title: 'Get Report',
      icon: <DashboardIcon />,
      onClick: handleClick
    },
    {
      title: 'Delete',
      icon: <DeleteOutlineIcon />,
      onClick: handleDelete
    }
  ]
  return (
    <>
      <IconButton onClick={e => setAnchorEl(e.currentTarget)} size='small'>
        <MoreHorizIcon />
      </IconButton>
      <Menu
        className='shift-menu'
        anchorEl={anchorEl}
        open={Boolean(anchorEl)}
        onClose={() => setAnchorEl(null)}
      >
        {menuItems.map((el, i) => (
          <MenuItem key={i} onClick={el.onClick}>
            <div className='shift-menu__item'>
              <span>{el.title}</span>
              {el.icon}
            </div>
          </MenuItem>
        ))}
      </Menu>
      <ShiftModal
        open={openEdit}
        handleClose={() => setOpenEdit(false)}
        editedShift={shift}
        date={shift.startAt as string}
      />
      <DeleteModal
        open={openDelete}
        handleClose={() => setOpenDelete(false)}
        name='shift'
        onSubmit={() => deleteShift(shift.id)}
      />
    </>
  )
}

export default ShiftCardMenu
