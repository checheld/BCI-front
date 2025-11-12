'use client'

import { useEffect } from 'react'
import { useTranslation } from 'react-i18next'
import TableLayout from '@/components/Tables/Layout'
import TableHeader from '@/components/Tables/Header'
import TableRowStaff from './components/TableRow'
import StaffTooltip from './components/Tooltip'
import StaffModal from './components/Modal'
import { useStaffStore } from './store'
import { useLoginStore } from '../login/store'
import { IEmployeeFetch } from '@/common/models/employee'
import '@/common/i18n/index'

export default function Staff() {
  const { t } = useTranslation()
  const { employees, openModal, isLoadingStaff, setOpenModal, getAllEmployees, setEditedEmployee } =
    useStaffStore()
  const { user } = useLoginStore()

  const titles = [
    t('staff.table.columns.first_name'),
    t('staff.table.columns.last_name'),
    t('staff.table.columns.phone'),
    t('staff.table.columns.tos_accepted'),
    t('staff.table.columns.actions')
  ]

  useEffect(() => {
    if (user) getAllEmployees(user.company.id)
  }, [user])

  const handleEdit = (emloyee: IEmployeeFetch) => {
    setEditedEmployee(emloyee)
    setOpenModal(true)
  }

  const handleClose = () => {
    setEditedEmployee(null)
    setOpenModal(false)
  }

  return (
    <>
      <section className='table-page'>
        <TableHeader
          title={t('staff.title')}
          buttonText={t('staff.add_button')}
          isLoading={isLoadingStaff.add}
          tooltip={<StaffTooltip />}
          handleClick={() => setOpenModal(true)}
        />
        <TableLayout titles={titles}>
          {employees && employees.length ? (
            employees.map((row, i) => <TableRowStaff key={i} row={row} handleEdit={handleEdit} />)
          ) : (
            <></>
          )}
        </TableLayout>
      </section>
      <StaffModal open={openModal} handleClose={handleClose} />
    </>
  )
}
