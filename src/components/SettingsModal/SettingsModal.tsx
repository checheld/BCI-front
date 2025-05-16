import * as React from 'react';
import { Box, Typography, Link } from '@mui/material';
import * as styled from './SettingsModalStyles';
import { Modal } from '@/components/Modal';

type SettingsModalProps = {
  isOpen: boolean;
  onClose: () => void;
};

const SettingsModal = ({ isOpen, onClose }: SettingsModalProps) => {
  const [selfieRequired, setSelfieRequired] = React.useState(false);
  const [locationRequired, setLocationRequired] = React.useState(false);
  const [name, setName] = React.useState('');

  const [staffManagerName, setStaffManagerName] = React.useState('');
  const [staffManagerWhatsApp, setStaffManagerWhatsApp] = React.useState('');

  const [address, setAddress] = React.useState('');
  const [email, setEmail] = React.useState('');

  const handleStaffManagerNameChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setStaffManagerName(e.target.value);
  };

  const handleStaffManagerWhatsAppChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setStaffManagerWhatsApp(e.target.value.replaceAll(/\D/g, ''));
  };

  return (

    <Modal open={isOpen} onClose={onClose} title='Settings'>
      <styled.ModalContent>
        {/* Selfie Checkbox */}
        <styled.CheckboxRow>
          <label>
            <input
              type='checkbox'
              checked={selfieRequired}
              onChange={() => {
                setSelfieRequired(!selfieRequired);
              }}

              disabled
            />
            Selfie at clock-in / clock-out
          </label>
          {/* Subtitle */}
          <Typography variant='caption' color='textSecondary' sx={{ display: 'block', mt: '0.4rem' }}>
             Can't be disabled on your plan
          </Typography>
        </styled.CheckboxRow>

        {/* Location Checkbox */}
        <styled.CheckboxRow>
          <label>
            <input
              type='checkbox'
              checked={locationRequired}
              onChange={() => {
                setLocationRequired(!locationRequired);
              }}

              disabled
            />
            Record Location at clock-in / clock-out
          </label>
          {/* Subtitle */}
          <Typography variant='caption' color='textSecondary' sx={{ display: 'block', mt: '0.4rem' }}>
             Can't be disabled on your plan
          </Typography>
        </styled.CheckboxRow>

        {/* Business Name Input */}
        <styled.Input
          type='text'
          placeholder='Name (Business or Legal Name)'
          value={name}
          onChange={e => {
            setName(e.target.value);
          }}
        />

        {/* Staff Managers Name Input (New) */}
        <styled.Input
          type='text'
          placeholder='Staff Managers Name:'
          value={staffManagerName}
          onChange={handleStaffManagerNameChange}
        />

        {/* Staff Managers WhatsApp Input (New) */}
        <styled.Input
          type='text'
          placeholder='Staff Managers WhatsApp:'
          value={staffManagerWhatsApp}
          onChange={handleStaffManagerWhatsAppChange}

          inputMode='numeric'
          pattern='[0-9]*'
        />

        {/* Billing Address Input */}
        <styled.Input
          type='text'
          placeholder='Billing Address'
          value={address}
          onChange={e => {
            setAddress(e.target.value);
          }}
        />

        {/* Billing Email Input */}
        <styled.Input
          type='email'
          placeholder='Your billing email address'
          value={email}
          onChange={e => {
            setEmail(e.target.value);
          }}
        />

        {/* Footer Content & Actions */}
        <styled.Footer>
          {/* Support and Delete Account Info */}
          <Box sx={{ mb: 2 }}> {/* Add some bottom margin */}
            <Typography variant='body2'> {/* Use Typography for consistent text style */}
               Get support{' '}
              {/* Make "here" a link */}
              <Link href='/support' target='_blank' rel='noopener noreferrer' color='primary' underline='hover'>
                 here
              </Link>, or email: help@BetterClockin.com
            </Typography>
            {/* Delete Account Info (assuming it stays as text) */}
            <Typography variant='body2' sx={{ mt: 1 }}> {/* Add some top margin */}
               Delete Account: email: help@BetterClockin.com
            </Typography>
          </Box>

          {/* Terms & Privacy Policy Links (New Section) */}
          <Box sx={{ mb: 2 }}> {/* Add some bottom margin */}
            <Typography variant='body2'> {/* Use Typography */}
                Review our{' '}
              {/* Link for Terms */}
              <Link href='/terms' target='_blank' rel='noopener noreferrer' color='primary' underline='hover'>
                  Terms
              </Link>{' & '} {/* Text between links */}
              {/* Link for Privacy Policy */}
              <Link href='/privacy-policy' target='_blank' rel='noopener noreferrer' color='primary' underline='hover'>
                  Privacy Policy
              </Link>
            </Typography>
          </Box>

          {/* Action Buttons */}
          <styled.Actions> {/* Actions container */}
            <button onClick={onClose}>Cancel</button>
            <button className='primary'>Save Changes</button> {/* Apply primary class */}
          </styled.Actions>
        </styled.Footer>
      </styled.ModalContent>
    </Modal>
  );
};

export default SettingsModal;
