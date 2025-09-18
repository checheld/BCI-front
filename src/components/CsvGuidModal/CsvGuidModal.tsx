import { Typography, Link } from "@mui/material";
import { Modal } from "../Modal";
import * as styled from "./CsvGuidModalStyles";

type Props = {
  open: boolean;
  onClose: () => void;
};

const CsvGuidModal: React.FC<Props> = (props) => {
  const modalContent = (
    <styled.ModalContent>
      <Typography variant='h2' fontSize='xx-large' gutterBottom>
        CSV Import Guide
      </Typography>

      <Typography variant='body1' fontSize='large' gutterBottom>
        1. Locate and open the <b>CSV_Example.csv</b> file that has just been
        downloaded to your computer.
      </Typography>

      <Typography variant='body1' fontSize='large' gutterBottom>
        2. Do not change the column headers in the first row.
      </Typography>

      <Typography variant='body1' fontSize='large' gutterBottom>
        3. Fill in your employees’ <b>First Name</b>, <b>Last Name</b>, and{" "}
        <b>Phone Number</b>.
      </Typography>

      <Typography variant='body1' fontSize='large' gutterBottom>
        4. Save the file in CSV format.
      </Typography>

      <Typography variant='body1' fontSize='large' gutterBottom>
        5. Click the blue <b>Upload</b> button in the application.
      </Typography>

      <Typography variant='body1' fontSize='large' gutterBottom>
        6. Select the updated file and confirm the upload.
      </Typography>

      <Typography variant='body1' fontSize='large' gutterBottom>
        7. Once the upload is complete, employees will be added automatically,
        and you will see a confirmation notification.
      </Typography>
    </styled.ModalContent>
  );

  return (
    <Modal
      open={props.open}
      onClose={props.onClose}
      title='How to Add Your Employees'
    >
      {modalContent}
    </Modal>
  );
};

export default CsvGuidModal;
