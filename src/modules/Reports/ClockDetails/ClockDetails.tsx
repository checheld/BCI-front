import * as React from 'react';
import {
  Typography,
  Button,
  Box,
  Avatar,
  Grid,
  IconButton,
} from '@mui/material';
import LocationOnIcon from '@mui/icons-material/LocationOn';
import WhatsAppIcon from '@mui/icons-material/WhatsApp';
import { Modal } from '@/components/Modal';

type ClockInOutRecord = {
  id: string;
  employeeName: string;
  phoneNumber: string;
  employeeId: string;
  clockIn: string;
  clockOut: string;
  locationIn?: { lat: string; lng: string } | undefined;
  locationOut?: { lat: string; lng: string } | undefined;
  selfieOut?: string | undefined;
  selfieIn?: string | undefined;
  date: string;
  timestamp: Date;
  inOutType: 'In' | 'Out';
};

type ClockDetailsProps = {
  open: boolean;
  onClose: () => void;
  record: ClockInOutRecord | undefined;
};

const ClockDetails: React.FC<ClockDetailsProps> = ({
  open,
  onClose,
  record,
}) => {
  const openGoogleMaps = (
    location: { lat: string; lng: string } | undefined,
  ) => {
    if (location?.lat && location.lng) {
      window.open(
        `https://www.google.com/maps/place/${location.lat},${location.lng}`,
        '_blank',
        'noopener,noreferrer',
      );
    }
  };

  const openWhatsApp = (phoneNumber: string | undefined) => {
    if (phoneNumber) {
      const whatsappUrl = `https://wa.me/${phoneNumber}`;
      window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
    }
  };

  if (!record) {
    return null; // Or a loading/empty state
  }

  console.log({ record });

  return (
    <Modal
      open={open}
      onClose={onClose}
      title='Clock Details'
      actions={<Button onClick={onClose}>Close</Button>}
    >
      <Box sx={{ pt: 2, pb: 2 }}>
        <Box
          sx={{
            mb: 2,
            background: '#EEE',
            textAlign: 'center',
          }}
        >
          <Typography
            variant='h6'
            gutterBottom
            sx={{ color: '#455f4e', background: '#b1d9c0' }}
          >
            {record.employeeName}
          </Typography>
          <Typography
            variant='subtitle2'
            gutterBottom
            sx={{ color: '#455f4e', borderBottom: 'solid 1px #b1d9c0' }}
          >
            {record.phoneNumber}
            <IconButton
              onClick={() => {
                openWhatsApp(record.phoneNumber);
              }}
              size='small'
              aria-label='send whatsapp message'
            >
              <WhatsAppIcon style={{ color: '#25D366' }} />
            </IconButton>
          </Typography>
          <Typography variant='subtitle2'>{record.date}</Typography>
        </Box>
        <Grid container spacing={2}>
          <Grid
            item
            xs={6}
            sx={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
            }}
          >
            <Typography
              variant='subtitle1'
              gutterBottom
              sx={{
                color: '#517f62',
                display: 'flex',
                alignItems: 'center',
                gap: '0.4rem',
              }}
            >
              In
            </Typography>
            <Avatar
              alt='Selfie In'
              src={record.selfieIn ?? undefined}
              sx={{ width: '8rem', height: '8rem', mr: '0.8rem' }}
            >
              {record.selfieIn
                ? null
                : record.employeeName.charAt(0).toUpperCase()}
            </Avatar>
            <Typography sx={{ color: '#517f62', fontSize: '1.2rem' }}>
              {record.clockIn ?? '-'}
            </Typography>
            {record.locationIn && (
              <IconButton
                onClick={() => {
                  openGoogleMaps(record.locationIn);
                }}
                size='small'
                aria-label='view location in'
              >
                <LocationOnIcon style={{ color: '#517f62' }} />
              </IconButton>
            )}
          </Grid>
          {record.clockOut ? (
            <Grid
              item
              xs={6}
              sx={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
              }}
            >
              <Typography
                variant='subtitle1'
                gutterBottom
                sx={{
                  color: '#cb6021',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.4rem',
                }}
              >
                Out
              </Typography>
              <Avatar
                alt='Selfie Out'
                src={record.selfieOut ?? undefined}
                sx={{ width: '8rem', height: '8rem', mr: '0.8rem' }}
              >
                {record.selfieOut
                  ? null
                  : record.employeeName.charAt(0).toUpperCase()}
              </Avatar>
              <Typography sx={{ color: '#cb6021', fontSize: '1.2rem' }}>
                {record.clockOut ?? '-'}
              </Typography>
              {record.locationOut && (
                <IconButton
                  onClick={() => {
                    openGoogleMaps(record.locationOut);
                  }}
                  size='small'
                  aria-label='view location out'
                >
                  <LocationOnIcon style={{ color: '#cb6021' }} />
                </IconButton>
              )}
            </Grid>
          ) : (
            ''
          )}
        </Grid>
      </Box>
    </Modal>
  );
};

export default ClockDetails;
