import { FC } from 'react'
import { useTranslation } from 'react-i18next'
import ModalLayout from '@/components/Modals/ModalLayout'

interface IProps {
  open: boolean
  name: string
  handleClose: () => void
  onSubmit: () => void
}

const DeleteModal: FC<IProps> = ({ open, name, handleClose, onSubmit }) => {
  const { t } = useTranslation()

  return (
    <ModalLayout open={open} handleClose={handleClose} handleSubmit={onSubmit} title=''>
      <h2>{`${t('modal.text.delete')} ${name}?`}</h2>
    </ModalLayout>
  )
}

export default DeleteModal
