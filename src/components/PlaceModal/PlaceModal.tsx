import * as React from "react";
import { toast } from "react-toastify";
import Button from "@mui/material/Button";
import Typography from "@mui/material/Typography";
import * as styled from "./PlaceModalStyles";
import { type PlaceFormData, type PlaceModalProps } from "./PlaceModal.types";
import { extractCoordinates } from "@/utils/extractCoordinates";
import { TextField } from "@mui/material";

const emptyForm: PlaceFormData = {
  id: "",
  companyId: "",
  name: "",
  lat: "",
  lng: "",
};

export enum ButtonStateType {
  GoToMaps = "goToMaps",
  PasteLink = "pasteLink",
}

const GoogleMapUrl = "https://www.google.com/maps";

const PlaceModal = ({
  isOpen,
  onClose,
  onSubmit,
  initialData,
}: PlaceModalProps) => {
  const [formData, setFormData] = React.useState<PlaceFormData>({
    ...emptyForm,
    ...initialData,
  });
  const [buttonState, setButtonState] = React.useState<ButtonStateType>(
    ButtonStateType.GoToMaps
  );
  const [formError, setFormError] = React.useState<string[]>([]);
  const [isDisable, setIsDisable] = React.useState<boolean>(true);

  const hasLocation = Boolean(formData.lat && formData.lng);

  React.useEffect(() => {
    if (isOpen) {
      if (initialData) {
        setFormData({ ...emptyForm, ...initialData });
      } else {
        setFormData({ ...emptyForm });
      }
      setFormError([]);
      setButtonState(ButtonStateType.GoToMaps);
    }
  }, [isOpen, initialData]);

  const updateFormData = (updates: Partial<PlaceFormData>) => {
    setFormData((prev) => ({ ...prev, ...updates }));
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;

    if (name && value) {
      setIsDisable(false);
      updateFormData({ [name]: value });
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.name) {
      //toast.error("Please enter a name for the place");
      const newError = "Please enter a name for the place";
      setFormError((prev) => [...prev, newError]);
      return;
    }

    if (!formData.lat || !formData.lng) {
      toast.error(
        "Please provide a valid location by pasting a Google Maps link"
      );
      return;
    }

    onSubmit(formData);
    setFormData({ ...emptyForm, companyId: initialData?.companyId ?? "" });
    setButtonState(ButtonStateType.GoToMaps);
    setIsDisable(true);
    onClose();
    toast.success("Place added successfully");
  };

  const openGoogleMaps = () => {
    window.open(GoogleMapUrl, "_blank");
    setButtonState(ButtonStateType.PasteLink);
  };

  const openGoogleMapsWithCoordinates = () => {
    if (hasLocation) {
      window.open(
        `${GoogleMapUrl}/place/${formData.lat},${formData.lng}`,
        "_blank"
      );
    } else {
      toast.error("No coordinates available");
    }
  };

  const handlePasteGoogleMapsUrl = async () => {
    try {
      const text = await navigator.clipboard.readText();
      const { lat, lng } = extractCoordinates(text);
      if (lat && lng) {
        setIsDisable(false);
        updateFormData({ lat, lng });
        setButtonState(ButtonStateType.GoToMaps);
      } else {
        throw new Error("Invalid link");
      }
    } catch {
      toast.error(
        "Could not extract coordinates from clipboard. Please paste manually."
      );
      setButtonState(ButtonStateType.GoToMaps);
    }
  };

  const handleButtonClick = () => {
    buttonState === ButtonStateType.GoToMaps
      ? openGoogleMaps()
      : handlePasteGoogleMapsUrl();
  };

  const handleDeleteLocation = () => {
    updateFormData({ lat: "", lng: "" });
  };

  return (
    <styled.ModalOverlay isOpen={isOpen}>
      <styled.ModalContainer>
        <styled.ModalHeader>
          <styled.ModalTitle>{"Add a Place / Location"}</styled.ModalTitle>
        </styled.ModalHeader>
        <form onSubmit={handleSubmit}>
          <FormRow label=''>
            <TextField
              name='name'
              type='text'
              fullWidth
              label='Name your place'
              value={formData.name}
              onChange={(e) => handleChange(e)}
              placeholder='Example: Warehouse One - Seattle'
              helperText={formError}
              error={Boolean(formError.length > 0)}
            />
          </FormRow>

          <FormRow label={<></>}>
            {hasLocation ? (
              <>
                <styled.LocationOnIcon
                  fontSize='medium'
                  onClick={openGoogleMapsWithCoordinates}
                />
                <styled.DeleteIcon
                  fontSize='small'
                  onClick={handleDeleteLocation}
                />
              </>
            ) : (
              <>
                <Typography
                  variant='body2'
                  sx={{ mb: 1, color: "text.secondary", fontWeight: 800 }}
                >
                  1. Click blue button below to go to Google Maps
                  <br />
                  2. Type location address and press Enter
                  <br />
                  3. Copy URL (https://www.google.com/maps/...) from top bar
                  <br />
                  4. Return here and click the blue button below to paste the
                  URL.
                </Typography>
                <Button
                  onClick={handleButtonClick}
                  variant='outlined'
                  style={{ marginTop: "0.8rem" }}
                >
                  {buttonState === ButtonStateType.GoToMaps
                    ? "Go to Google Maps"
                    : "Paste Google Maps Link"}
                  {hasLocation ? (
                    <styled.CheckCircleIcon fontSize='small' />
                  ) : (
                    <styled.LocationOffIcon fontSize='small' />
                  )}
                </Button>
              </>
            )}
          </FormRow>

          <Typography variant='body2' sx={{ mb: 2, color: "text.secondary" }}>
            That's it! System will automatically add address and coordinates.
            <br />
            BTW, a URL is the full https://www.google.com/maps/xyz...thing.
            <br />
          </Typography>

          <styled.ModalFooter>
            <styled.SecondaryButton onClick={onClose}>
              Cancel
            </styled.SecondaryButton>
            <styled.PrimaryButton type='submit' disabled={isDisable}>
              Save
            </styled.PrimaryButton>
          </styled.ModalFooter>
        </form>
      </styled.ModalContainer>
    </styled.ModalOverlay>
  );
};

type FormRowProps = {
  label: React.ReactNode;
  children: React.ReactNode;
};

const FormRow = ({ label, children }: FormRowProps) => (
  <styled.FormRow>
    <label>{label}</label>
    {children}
  </styled.FormRow>
);

export default PlaceModal;
