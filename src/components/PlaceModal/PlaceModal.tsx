import * as React from 'react';
import { toast } from 'react-toastify';
import Button from '@mui/material/Button';
import * as styled from './PlaceModalStyles';
import {
  type PlaceFormData,
  type PlaceModalProps,
} from './PlaceModal.types';
import { extractCoordinates } from '@/utils/extractCoordinates';

const emptyForm: PlaceFormData = {
  id: '',
  companyId: '',
  name: '',
  lat: '',
  lng: '',
  address: '',
  city: '',
  country: '',
};

export enum ButtonStateType {
  GoToMaps = 'goToMaps',
  PasteLink = 'pasteLink',
}

const GoogleMapUrl = 'https://www.google.com/maps';

const PlaceModal = ({ isOpen, onClose, onSubmit, initialData }: PlaceModalProps) => {
  const [formData, setFormData] = React.useState<PlaceFormData>({ ...emptyForm, ...initialData });
  const [buttonState, setButtonState] = React.useState<ButtonStateType>(ButtonStateType.GoToMaps);

  const hasLocation = Boolean(formData.lat && formData.lng);

  React.useEffect(() => {
    if (initialData) {
      setFormData({ ...emptyForm, ...initialData });
      setButtonState(ButtonStateType.GoToMaps);
    }
  }, [initialData]);

  const updateFormData = (updates: Partial<PlaceFormData>) => {
    setFormData(prev => ({ ...prev, ...updates }));
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    updateFormData({ [name]: value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(formData);
    setFormData({ ...emptyForm, companyId: initialData?.companyId ?? '' });
    setButtonState(ButtonStateType.GoToMaps);
    onClose();
  };

  const openGoogleMaps = () => {
    window.open(GoogleMapUrl, '_blank');
    setButtonState(ButtonStateType.PasteLink);
  };

  const openGoogleMapsWithCoordinates = () => {
    if (hasLocation) {
      window.open(`${GoogleMapUrl}/place/${formData.lat},${formData.lng}`, '_blank');
    } else {
      toast.error('No coordinates available');
    }
  };

  const handlePasteGoogleMapsUrl = async () => {
    try {
      const text = await navigator.clipboard.readText();
      const { lat, lng } = extractCoordinates(text);
      if (lat && lng) {
        updateFormData({ lat, lng });
        setButtonState(ButtonStateType.GoToMaps);
      } else {
        throw new Error('Invalid link');
      }
    } catch {
      toast.error('Could not extract coordinates from clipboard. Please paste manually.');
      setButtonState(ButtonStateType.GoToMaps);
    }
  };

  const handleButtonClick = () => {
    buttonState === ButtonStateType.GoToMaps ? openGoogleMaps() : handlePasteGoogleMapsUrl();
  };

  const handleDeleteLocation = () => {
    updateFormData({ lat: '', lng: '' });
  };

  return (
    <styled.ModalOverlay isOpen={isOpen}>
      <styled.ModalContainer>
        <form onSubmit={handleSubmit}>
          <FormRow label='Name'>
            <styled.TextField
              name='name'
              value={formData.name}
              onChange={handleChange}
              placeholder='Place Name'
              required
            />
          </FormRow>

          <FormRow label='Place'>
            {hasLocation ? (<>
              <styled.LocationOnIcon fontSize='medium' onClick={openGoogleMapsWithCoordinates} />
              <styled.DeleteIcon fontSize='small' onClick={handleDeleteLocation} />
            </>

            ) : (
              <Button
                onClick={handleButtonClick}
                variant='outlined'
                style={{ marginTop: '0.8rem' }}
              >
                {buttonState === ButtonStateType.GoToMaps ? 'Go to Google Maps' : 'Paste Google Maps Link'}
                {hasLocation ? (
                  <styled.CheckCircleIcon fontSize='small' />
                ) : (
                  <styled.LocationOffIcon fontSize='small' />
                )}
              </Button>
            )}
          </FormRow>

          <FormRow label='Address'>
            <styled.TextField
              name='address'
              value={formData.address}
              onChange={handleChange}
              placeholder='Address'
            />
          </FormRow>

          <FormRow label='City'>
            <styled.TextField
              name='city'
              value={formData.city}
              onChange={handleChange}
              placeholder='City'
            />
          </FormRow>

          <FormRow label='Country'>
            <styled.TextField
              name='country'
              value={formData.country}
              onChange={handleChange}
              placeholder='Country'
            />
          </FormRow>

          <styled.ModalFooter>
            <styled.SecondaryButton onClick={onClose}>Cancel</styled.SecondaryButton>
            <styled.PrimaryButton type='submit'>Save</styled.PrimaryButton>
          </styled.ModalFooter>
        </form>
      </styled.ModalContainer>
    </styled.ModalOverlay>
  );
};

type FormRowProps = {
  label: string;
  children: React.ReactNode;
};

const FormRow = ({ label, children }: FormRowProps) => (
  <styled.FormRow>
    <label>{label}</label>
    {children}
  </styled.FormRow>
);

export default PlaceModal;
