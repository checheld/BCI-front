'use client'

import { useEffect } from 'react'
import { useTranslation } from 'react-i18next'
import TableLayout from '@/components/Tables/Layout'
import TableHeader from '@/components/Tables/Header'
import TableRowTerms from './components/TableRow'
import TermsModal from './components/Modal'
import { useTermsStore } from './store'
import { ITermsFetch } from '@/common/models/terms'
import '@/common/i18n/index'

export default function StaffTerms() {
  const { t } = useTranslation()
  const { terms, openModal, isLoadingTerms, setOpenModal, getAllTerms, setEditedTerms } =
    useTermsStore()

  const titles = [t('terms.table.columns.title'), t('terms.table.columns.description')]

  useEffect(() => {
    getAllTerms()
  }, [])

  const handleEdit = (terms: ITermsFetch) => {
    setEditedTerms(terms)
    setOpenModal(true)
  }

  const handleClose = () => {
    setEditedTerms(null)
    setOpenModal(false)
  }

  return (
    <>
      <section className='table-page'>
        <TableHeader
          title={t('terms.title')}
          buttonText={t('terms.add_button')}
          isLoading={isLoadingTerms.add}
          handleClick={() => setOpenModal(true)}
        />
        <TableLayout titles={titles}>
          {terms && terms.length ? (
            terms.map((row, i) => <TableRowTerms key={i} row={row} handleEdit={handleEdit} />)
          ) : (
            <></>
          )}
        </TableLayout>
      </section>
      <TermsModal open={openModal} handleClose={handleClose} />
    </>
  )
}
