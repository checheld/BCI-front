import { FC, JSX } from 'react'
import { Button } from '@mui/material'

interface IProps {
  title: string
  buttonText: string
  isLoading: boolean
  tooltip?: JSX.Element
  handleClick: () => void
}

const TableHeader: FC<IProps> = ({ title, buttonText, isLoading, tooltip, handleClick }) => {
  return (
    <div className='table-page__header'>
      <div className='table-page__header__title'>
        <h1>{title}</h1>
        {tooltip}
      </div>
      <Button variant='contained' onClick={handleClick} loading={isLoading}>
        {buttonText}
      </Button>
    </div>
  )
}

export default TableHeader
