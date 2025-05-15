import * as React from 'react';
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
  const [address, setAddress] = React.useState('');
  const [email, setEmail] = React.useState('');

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
            />
            Selfie at clock-in / clock-out
          </label>
        </styled.CheckboxRow>

        <styled.CheckboxRow>
          <label>
            <input
              type='checkbox'
              checked={locationRequired}
              onChange={() => {
                setLocationRequired(!locationRequired);
              }}
            />
            Record Location at clock-in / clock-out
          </label>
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
          <div>
            Get Support: email: support@betterClockin.com
            <br />
            Delete Account: email: support@betterClockin.com
          </div>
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
