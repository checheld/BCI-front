import * as React from "react";
import { Box } from "@mui/material";
import Draggable from "react-draggable";
import { type Table as TableType, TableForm } from "./TableTypes";

type TableProps = {
  table: TableType;
  openTableMenu: (table: TableType) => void;
};

const Table = ({ table, openTableMenu }: TableProps) => {
  const { position, dimensions, shape, number } = table;

  const handleDragStop = (e: any, data: any) => {
    // updateTablePosition(table.id, data.x, data.y);
    // eslint-disable-next-line @typescript-eslint/no-unsafe-assignment
    // console.log({ table: table.id, x: data.x, y: data.y });
  };

  // const actualizarPosicionMesa = (idMesa: string, x: number, y: number) => {
  // fetch(`/api/mesas/${idMesa}/posicion`, {
  // method: 'PUT',
  // headers: { 'Content-Type': 'application/json' },
  // body: JSON.stringify({ x, y }),
  // })
  // .then((res) => res.json())
  // .then((mesaActualizada: Mesa) => {
  // Actualizar el estado en el componente padre si es necesario
  // })
  // .catch((err) => console.error(err));
  // };

  const handleClick = () => {
    openTableMenu(table);
  };

  const tableStyles = {
    position: "absolute" as const,
    left: position.x,
    top: position.y,
    width:
      shape === TableForm.SQUARE ? dimensions.width : dimensions.radius! * 2,
    height:
      shape === TableForm.SQUARE ? dimensions.height : dimensions.radius! * 2,
    backgroundColor: "lightgray",
    border: "1px solid black",
    borderRadius: shape === TableForm.CIRCLE ? "50%" : "0%",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    cursor: "pointer",
  };

  return (
    <Draggable
      defaultPosition={{ x: position.x, y: position.y }}
      onStop={handleDragStop}
    >
      <Box sx={tableStyles} onClick={handleClick}>
        {number}
      </Box>
    </Draggable>
  );
};

export default Table;
