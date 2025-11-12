import { FC } from 'react'
import { useTranslation } from 'react-i18next'
import { Backdrop, Button, Fade, IconButton, Modal, Tooltip } from '@mui/material'
import CloseIcon from '@mui/icons-material/Close'
import './styles.sass'

interface IProps {
  open: boolean
  handleClose: () => void
  title: string
  handleSubmit: () => void
  disabled?: boolean
  children: React.ReactNode
  width?: number
}

const ModalLayout: FC<IProps> = ({
  open,
  handleClose,
  handleSubmit,
  children,
  title,
  disabled,
  width
}) => {
  const { t } = useTranslation()
  return (
    <Modal
      open={open}
      onClose={handleClose}
      closeAfterTransition
      slots={{ backdrop: Backdrop }}
      slotProps={{
        backdrop: {
          timeout: 500
        }
      }}
    >
      <Fade in={open}>
        <div className='modal' style={{ width: `${width ?? 500}px` }}>
          <div className='modal__header'>
            <h2>{title}</h2>
            <Tooltip title={t('modal.close')}>
              <IconButton aria-label='close' onClick={handleClose}>
                <CloseIcon />
              </IconButton>
            </Tooltip>
          </div>
          {children}
          <div className='modal__buttons'>
            <Button variant='outlined' onClick={handleClose}>
              {t('modal.cancel')}
            </Button>
            <Button variant='contained' onClick={handleSubmit} disabled={disabled}>
              {t('modal.save')}
            </Button>
          </div>
        </div>
      </Fade>
    </Modal>
  )
}

export default ModalLayout
