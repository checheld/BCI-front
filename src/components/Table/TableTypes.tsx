export type Table = {
  id: string;
  position: {
    x: number;
    y: number;
  };
  dimensions: {
    width?: number;
    height?: number;
    radius?: number;
  };
  shape: TableForm;
  number: number;
  diners: number;
};

export enum TableForm {
  SQUARE = 'square',
  CIRCLE = 'circle',
}

