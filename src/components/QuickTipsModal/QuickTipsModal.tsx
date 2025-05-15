import * as React from 'react';
import Modal from '../Modal/Modal';
import * as styled from './QuickTipsModalStyles';

type QuickTipsModalProps = {
  open: boolean;
  onClose: () => void;
};

const quickTipsContent = (
  <styled.ModalContent>
    <p>
      <strong>Adding Staff - It's FREE!</strong>
      <br /><br />
      Monthly fee applies when staff clock-ins or confirms shifts.
      <br />
      No charges for inactive staff members.
      <br />
      Add staff with a name &amp; WhatsApp number (use country code).
    </p>
    <p>
      Then either:
      <br />
      a) Send <b>Invite</b> messages directly to their WhatsApp, or
      <br />
      b) <b>Create shifts</b> for new staff to confirm their schedule.
    </p>
    <p>
      Staff accepts terms and privacy policy before system use.
      <br />
      <b>Profile images</b> update automatically with first clock-in selfie.
    </p>
    <p>
      <strong>No WhatsApp Yet?</strong>
      <br />
      Add staff members now even if they don’t have WhatsApp. Simply text them later to download the free app from their app store. They can install WhatsApp either before or after being added to your staff list.
    </p>
    <p>
      <strong>What is WhatsApp?</strong>
      <br />
      WhatsApp, owned by Facebook, has over 2 billion active users worldwide and is the most used messaging app globally. It’s considered a secure messenger due to its end-to-end encryption, which protects messages from being read by anyone other than the sender and recipient, including WhatsApp itself.
    </p>
  </styled.ModalContent>
);

const QuickTipsModal: React.FC<QuickTipsModalProps> = ({ open, onClose }) => {
  return (
    <Modal
      open={open}
      onClose={onClose}
      title='QUICK TIPS'
      // actions={...} // Add actions here if needed for the modal footer
    >
      {quickTipsContent} {/* Use the predefined content */}
    </Modal>
  );
};

export default QuickTipsModal;
