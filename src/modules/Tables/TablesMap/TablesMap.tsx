import * as React from 'react';
import { Box } from '@mui/material';
import Table from '../../../components/Table';
import { type Table as TableType } from '../../../components/Table/TableTypes';
import TableMenu from '../TableMenu';

const MapaDeMesas = () => {
  const [tables, setTables] = React.useState<TableType[]>([]);
  const [selectedTable, setSelectedTable] = React.useState<TableType | undefined>(undefined);

  const openTableMenu = (table: TableType) => {
    setSelectedTable(table);
  };

  const closeTableMenu = () => {
    setSelectedTable(undefined);
  };

  return (
    <>
      <Box sx={{ width: '800px', height: '600px', position: 'relative' }}>
        {tables.map(table => (
          <Table key={table.id} table={table} openTableMenu={openTableMenu} />
        ))}
      </Box>

      {selectedTable && (
        <TableMenu table={selectedTable} onClose={closeTableMenu} />
      )}
    </>
  );
};

export default MapaDeMesas;
