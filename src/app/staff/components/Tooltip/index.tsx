import React from 'react'
import { Trans, useTranslation } from 'react-i18next'
import { Tooltip } from '@mui/material'
import HelpIcon from '@mui/icons-material/Help'

export default function StaffTooltip() {
  const { t } = useTranslation()
  return (
    <Tooltip
      leaveTouchDelay={3000}
      enterTouchDelay={50}
      title={
        <React.Fragment>
          <div className='table-page__header__title__tooltip'>
            <b>{t('staff.tooltip.b1')}</b>
            <p>{t('staff.tooltip.p1')}</p>
            <p>
              <Trans i18nKey='staff.tooltip.p2' components={{ 1: <b /> }}>
                Then either:
                <br />
                a) Send <b>Invite</b> messages directly to their WhatsApp, or <br />
                b) <b>Create shifts</b> for new staff to confirm their schedule.
              </Trans>
            </p>
            <p>
              <Trans i18nKey='staff.tooltip.p3' components={{ 1: <b /> }}>
                Staff accepts terms and privacy policy before system use.
                <br />
                <b>Profile images</b> update automatically with first clock-in selfie.
              </Trans>
            </p>
            <div>
              <b>{t('staff.tooltip.b2')}</b>
              <p>{t('staff.tooltip.p4')}</p>
            </div>
            <div>
              <b>{t('staff.tooltip.b3')}</b>
              <p>{t('staff.tooltip.p5')}</p>
            </div>
          </div>
        </React.Fragment>
      }
    >
      <HelpIcon />
    </Tooltip>
  )
}
