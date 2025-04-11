import * as React from 'react';
import {
  TableBody,
  TableCell,
  TableHead,
  TableRow,
  IconButton,
  Box,
  CircularProgress,
  Avatar,
} from '@mui/material';
import VisibilityIcon from '@mui/icons-material/Visibility';

type ReportRecord = {
  id: string;
  employeeName: string;
  employeeId: string;
  clockIn: string;
  clockOut: string;
  selfieIn?: string | undefined;
  selfieOut?: string | undefined;
  date: string;
  timestamp: Date;
  inOutType: 'In' | 'Out';
};

type ReportsTableProps = {
  records: ReportRecord[];
  loading: boolean;
  onViewDetails: (record: ReportRecord) => void;
};

const ReportsTable: React.FC<ReportsTableProps> = ({ records, loading, onViewDetails }) => {
  if (loading) {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', p: 4 }}>
        <CircularProgress />
      </Box>
    );
  }

  if (records.length === 0) {
    return (
      <TableRow>
        <TableCell colSpan={5} align='center'>
          No records found
        </TableCell>
      </TableRow>
    );
  }

  return (
    <React.Fragment>
      <TableHead>
        <TableRow>
          <TableCell>Staff</TableCell>
          <TableCell>Clock In</TableCell>
          <TableCell>Clock Out</TableCell>
          <TableCell>Date</TableCell>
          <TableCell></TableCell>
        </TableRow>
      </TableHead>
      <TableBody>
        {records.map(record => (
          <TableRow key={record.id}>
            <TableCell sx={{ display: 'flex', alignItems: 'center' }}>
              <Avatar
                alt={record.employeeName}
                src={record.selfieIn ?? record.selfieOut ?? undefined}
                sx={{ width: '4rem', height: '4rem', mr: '0.4rem' }}
              >
                {(!record.selfieOut && !record.selfieIn) && record.employeeName.charAt(0).toUpperCase()}
              </Avatar>
              {record.employeeName}
            </TableCell>
            <TableCell>{record.clockIn ?? '-'}</TableCell>
            <TableCell>{record.clockOut ?? '-'}</TableCell>
            <TableCell>{record.date}</TableCell>
            <TableCell>
              <IconButton
                aria-label='view details'
                onClick={() => {
                  onViewDetails(record);
                }}
              >
                <VisibilityIcon/>
              </IconButton>
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </React.Fragment>
  );
};

export default ReportsTable;
