import React from 'react';
import {
  Modal,
  Box,
  Typography,
  IconButton,
  type ModalProps as MuiModalProps, // Import the MUI ModalProps type
} from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';

type ModalHeaderProps = {
  title: React.ReactNode;
  onClose: () => void;
};

const ModalHeader: React.FC<ModalHeaderProps> = ({ title, onClose }) => (
  <Box sx={{
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: theme => theme.spacing(2),
    borderBottom: 1,
    borderColor: 'divider',
  }}>
    <Typography variant='h6' component='h2'>
      {title}
    </Typography>
    <IconButton aria-label='close' onClick={onClose}>
      <CloseIcon />
    </IconButton>
  </Box>
);

type ModalContentProps = {
  children: React.ReactNode;
};

const ModalContent: React.FC<ModalContentProps> = ({ children }) => (
  <Box sx={{ padding: theme => theme.spacing(3) }}>
    {children}
  </Box>
);

type ModalActionsProps = {
  children: React.ReactNode;
};

const ModalActions: React.FC<ModalActionsProps> = ({ children }) => (
  <Box sx={{
    padding: theme => theme.spacing(2),
    display: 'flex',
    justifyContent: 'flex-end',
    borderTop: 1,
    borderColor: 'divider',
  }}>
    {children}
  </Box>
);

type CustomModalProps = {
  title?: React.ReactNode;
  children?: React.ReactNode;
  actions?: React.ReactNode;
  onClose: () => void;
} & Omit<MuiModalProps, 'children'>;

const CustomModal: React.FC<CustomModalProps> = ({
  open,
  onClose,
  title,
  children,
  actions,
  ...other
}) => {
  return (
    <Modal
      open={open}
      onClose={onClose}
      aria-labelledby='custom-modal-title'
      aria-describedby='custom-modal-description'
      {...other}
    >
      <Box sx={{
        position: 'absolute',
        top: '50%',
        left: '50%',
        transform: 'translate(-50%, -50%)',
        bgcolor: 'background.paper',
        boxShadow: theme => theme.shadows[5],
        borderRadius: 1,
        minWidth: 300,
      }}>
        {title && <ModalHeader title={title} onClose={onClose} />}
        {children && <ModalContent>{children}</ModalContent>}
        {actions && <ModalActions>{actions}</ModalActions>}
      </Box>
    </Modal>
  );
};

export default CustomModal;
