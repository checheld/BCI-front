import {
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogContentText,
  DialogTitle,
  useMediaQuery,
  useTheme,
} from "@mui/material";

type TSubmitModal = {
  isOpen: boolean;
  text: string;
  title: string;
  onClose: () => void;
  onSubmit: () => void;
};

const SubmitModal: React.FC<TSubmitModal> = (props) => {
  const theme = useTheme();
  const fullScreen = useMediaQuery(theme.breakpoints.down("md"));
  return (
    <Dialog
      fullScreen={fullScreen}
      open={props.isOpen}
      onClose={props.onClose}
      aria-labelledby='responsive-dialog-title'
      maxWidth='xs'
    >
      <DialogTitle id='responsive-dialog-title'>{props.title}</DialogTitle>
      <DialogContent>
        <DialogContentText>{props.text}</DialogContentText>
      </DialogContent>
      <DialogActions>
        <Button autoFocus onClick={props.onClose} color='error'>
          Disagree
        </Button>
        <Button onClick={props.onSubmit} autoFocus color='success'>
          Agree
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default SubmitModal;
