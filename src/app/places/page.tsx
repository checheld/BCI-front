'use client'

import { useEffect } from 'react'
import { useTranslation } from 'react-i18next'
import TableLayout from '@/components/Tables/Layout'
import TableHeader from '@/components/Tables/Header'
import TableRowPlace from './components/TableRow'
import PlaceModal from './components/Modal'
import { usePlaceStore } from './store'
import { useLoginStore } from '../login/store'
import { IPlaceFetch } from '@/common/models/place'
import '@/common/i18n/index'

export default function Places() {
  const { t } = useTranslation()
  const { user } = useLoginStore()
  const { places, openModal, isLoadingPlace, setOpenModal, getAllPlaces, setEditedPlace } =
    usePlaceStore()

  const titles = [
    t('place.table.columns.place'),
    t('place.table.columns.lat'),
    t('place.table.columns.lng'),
    t('place.table.columns.actions')
  ]

  useEffect(() => {
    if (user) getAllPlaces(user.company.id)
  }, [user])

  const handleEdit = (place: IPlaceFetch) => {
    setEditedPlace(place)
    setOpenModal(true)
  }

  const handleClose = () => {
    setEditedPlace(null)
    setOpenModal(false)
  }

  return (
    <>
      <section className='table-page'>
        <TableHeader
          title={t('place.title')}
          buttonText={t('place.add_button')}
          isLoading={isLoadingPlace.add}
          handleClick={() => setOpenModal(true)}
        />
        <TableLayout titles={titles}>
          {places && places.length ? (
            places.map(row => <TableRowPlace key={row.id} row={row} handleEdit={handleEdit} />)
          ) : (
            <></>
          )}
        </TableLayout>
      </section>
      <PlaceModal open={openModal} handleClose={handleClose} />
    </>
  )
}
