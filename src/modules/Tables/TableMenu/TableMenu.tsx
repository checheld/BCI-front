import * as React from 'react';
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  TextField,
  Select,
  MenuItem,
  FormControl,
  InputLabel,
} from '@mui/material';
import { TableForm, type Table as TableType } from '@/components/Table/TableTypes';

type TableMenuProps = {
  table: TableType;
  onClose: () => void;
};

const TableMenu = ({
  table,
  onClose,
}: TableMenuProps) => {
  const [tableData, setTableData] = React.useState<TableType>(table);

  const updateTable = () => '';
  const removeTable = () => '';

  const handleSave = () => {
    // updateTable(tableData);
    onClose();
  };

  return (
    <Dialog open onClose={onClose}>
      <DialogTitle>Mesa {tableData.number}</DialogTitle>
      <DialogContent>
        <TextField
          margin='dense'
          label='Número'
          name='number'
          type='number'
          fullWidth
          value={tableData.number}
          // onChange={handleChange}
          // TODO: use react-hook-form
        />
        <FormControl fullWidth margin='dense'>
          <InputLabel>Forma</InputLabel>
          <Select name='forma' value={tableData.shape}>
            <MenuItem value={TableForm.SQUARE}>Cuadrada</MenuItem>
            <MenuItem value={TableForm.CIRCLE}>Redonda</MenuItem>
          </Select>
        </FormControl>

        {/* <Typography variant='h6' mt={2}>
          Reservas:
        </Typography>
        {tableData.reservas.length > 0 ? (
          <List>
            {mesa.reservas.map(reserva => (
              <ListItem key={reserva.id}>
                <ListItemText
                  primary={`${new Date(reserva.fecha).toLocaleString()} - ${reserva.cliente}`}
                  secondary={`${reserva.numeroPersonas} personas`}
                />
              </ListItem>
            ))}
          </List>
        ) : (
          <Typography>No hay reservas para esta mesa.</Typography>
        )} */}
      </DialogContent>
      <DialogActions>
        <Button onClick={handleSave} variant='contained'>
          Guardar cambios
        </Button>
        <Button onClick={onClose}>Cerrar</Button>
      </DialogActions>
    </Dialog>
  );
};

export default TableMenu;
