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
          <Typography variant='caption' color='textSecondary' sx={{ display: 'block', mt: '0.4rem' }}>
             Can't be disabled on your plan
          </Typography>
        </styled.CheckboxRow>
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
          <Typography variant='caption' color='textSecondary' sx={{ display: 'block', mt: '0.4rem' }}>
             Can't be disabled on your plan
          </Typography>
        </styled.CheckboxRow>
        <styled.Input
          type='text'
          placeholder='Name (Business or Legal Name)'
          value={name}
          onChange={e => {
            setName(e.target.value);
          }}
        />
        <styled.Input
          type='text'
          placeholder='Staff Managers Name:'
          value={staffManagerName}
          onChange={handleStaffManagerNameChange}
        />
        <styled.Input
          type='text'
          placeholder='Staff Managers WhatsApp:'
          value={staffManagerWhatsApp}
          onChange={handleStaffManagerWhatsAppChange}

          inputMode='numeric'
          pattern='[0-9]*'
        />
        <styled.Input
          type='text'
          placeholder='Billing Address'
          value={address}
          onChange={e => {
            setAddress(e.target.value);
          }}
        />
        <styled.Input
          type='email'
          placeholder='Your billing email address'
          value={email}
          onChange={e => {
            setEmail(e.target.value);
          }}
        />
        <styled.Footer>
          <Box sx={{ mb: 2 }}>
            <Typography variant='body2'>
               Get support{' '}
              <Link href='/support' target='_blank' rel='noopener noreferrer' color='primary' underline='hover'>
                 here
              </Link>, or email: help@BetterClockin.com
            </Typography>
            <Typography variant='body2' sx={{ mt: '0.4rem' }}>
               Delete Account: email: help@BetterClockin.com
            </Typography>
          </Box>
          <Box sx={{ mb: 2 }}>
            <Typography variant='body2'>
                Review our{' '}
              <Link href='/terms' target='_blank' rel='noopener noreferrer' color='primary' underline='hover'>
                  Terms
              </Link>{' & '}
              <Link href='/privacy-policy' target='_blank' rel='noopener noreferrer' color='primary' underline='hover'>
                  Privacy Policy
              </Link>
            </Typography>
          </Box>
          <styled.Actions>
            <button onClick={onClose}>Cancel</button>
            <button className='primary'>Save Changes</button>
          </styled.Actions>
        </styled.Footer>
      </styled.ModalContent>
    </Modal>
  );
};

export default SettingsModal;
