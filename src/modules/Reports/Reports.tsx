import * as React from 'react';
import { toast } from 'react-toastify';
import {
  startOfDay,
  endOfDay,
  startOfWeek,
  startOfMonth,
  format,
} from 'date-fns';
import {
  Typography,
  Container,
  Card,
  Stack,
  Table,
  Button,
  useTheme,
  useMediaQuery,
} from '@mui/material';
import ReportsTable from './ReportsTable';
import ClockDetails from './ClockDetails';
import PageContainer from '@/components/PageContainer';
import { useAdminStore } from '@/services/store/adminStore/AdminStoreContext';
import { RangeFilter } from '@/components/Filters/RangeFilter';
import { TimeFilter } from '@/components/Filters/TimeFilter';
import { SearchInput } from '@/components/Filters/SearchInput';
import api from '@/services/api/admin';
import useDebounce from '@/hooks/useDebounce';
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

const ReportsPage = () => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));
  const isTablet = useMediaQuery(theme.breakpoints.between('sm', 'md'));

  const { company } = useAdminStore();
  const [isLoading, setIsLoading] = React.useState(true);
  const [searchQuery, setSearchQuery] = React.useState('');
  const debouncedSearchQuery = useDebounce(searchQuery, 500);
  const [selectedTimeFilter, setSelectedTimeFilter] = React.useState<
  '' | 'Today' | 'Weekly' | 'Monthly'
  >('Today');
  const [dateRange, setDateRange] = React.useState<{
    start: string;
    end: string;
  }>({ start: '', end: '' });
  const [records, setRecords] = React.useState<ClockInOutRecord[]>([]);
  const companyId = company?.id ?? '';
  const [isRangeFilterOpen, setIsRangeFilterOpen] = React.useState(false);
  const [selectedRecordDetails, setSelectedRecordDetails]
    = React.useState<ClockInOutRecord | undefined>(undefined);
  const [isDetailsModalOpen, setIsDetailsModalOpen] = React.useState(false);

  const dateRangeFilters = React.useMemo(() => {
    const now = new Date();
    switch (selectedTimeFilter) {
      case 'Today': {
        return {
          start: startOfDay(now).toISOString(),
          end: endOfDay(now).toISOString(),
        };
      }

      case 'Weekly': {
        return {
          start: startOfWeek(now).toISOString(),
          end: endOfDay(now).toISOString(),
        };
      }

      case 'Monthly': {
        return {
          start: startOfMonth(now).toISOString(),
          end: endOfDay(now).toISOString(),
        };
      }

      default: {
        return dateRange;
      }
    }
  }, [selectedTimeFilter, dateRange]);

  const fetchRecords = React.useCallback(async () => {
    if (!companyId) {
      return;
    }

    try {
      setIsLoading(true);
      const data = await api.clockInOut.get.filtered(
        companyId,
        debouncedSearchQuery,
        dateRangeFilters.start,
        dateRangeFilters.end,
      );

      const initialLocation = { lat: '', lng: '' };

      const grouped = data.reduce(
        (acc: Record<string, ClockInOutRecord>, record) => {
          const dateKey = new Date(record.timestamp)
            .toISOString()
            .split('T')[0];
          const key = `${dateKey}-${record.employeeId}`;

          acc[key] ??= {
            id: record.id,
            employeeName: record.employeeName,
            phoneNumber: record.phoneNumber,
            employeeId: record.employeeId,
            clockIn: '',
            clockOut: '',
            selfieIn: '',
            selfieOut: '',
            locationIn: initialLocation,
            locationOut: initialLocation,
            date: dateKey,
            timestamp: record.timestamp,
            inOutType: record.inOutType,
          };

          const time = new Date(record.timestamp).toLocaleTimeString([], {
            hour: '2-digit',
            minute: '2-digit',
          });

          if (record.inOutType === 'In') {
            acc[key].clockIn = time;
            acc[key].selfieIn = record.selfieUrl;
            acc[key].locationIn = record.lat && record.lng ? { lat: record.lat, lng: record.lng } : initialLocation;
          } else {
            acc[key].clockOut = time;
            acc[key].selfieOut = record.selfieUrl;
            acc[key].locationOut = record.lat && record.lng ? { lat: record.lat, lng: record.lng } : initialLocation;
          }

          return acc;
        },
        {},
      );

      setRecords(Object.values(grouped));
    } catch (error) {
      console.error('Error fetching records:', error);
      setRecords([]);
    } finally {
      setIsLoading(false);
    }
  }, [companyId, debouncedSearchQuery, dateRangeFilters]);

  const handleSearch = React.useCallback((value: string) => {
    setSearchQuery(value);
  }, []);

  const handleTimeFilterChange = React.useCallback(
    (filter: 'Today' | 'Weekly' | 'Monthly') => {
      setSelectedTimeFilter(filter);
      setDateRange({ start: '', end: '' });
    },
    [],
  );

  const handleDateRangeSubmit = React.useCallback(
    (start: string, end: string) => {
      const startDate = new Date(start);
      const endDate = new Date(end);

      if (startDate > endDate) {
        toast.error('The start date cannot be greater than the end date.');
        return;
      }

      setDateRange({ start, end });
      setSelectedTimeFilter('');
      setIsRangeFilterOpen(false);
    },
    [],
  );

  const handleOpenRangeFilter = React.useCallback(() => {
    setIsRangeFilterOpen(true);
  }, []);

  const handleCloseRangeFilter = React.useCallback(() => {
    setIsRangeFilterOpen(false);
  }, []);

  const handleViewDetails = React.useCallback((record: ClockInOutRecord) => {
    setSelectedRecordDetails(record);
    setIsDetailsModalOpen(true);
  }, []);

  const handleCloseDetailsModal = React.useCallback(() => {
    setIsDetailsModalOpen(false);
    setSelectedRecordDetails(undefined);
  }, []);

  const downloadCsv = React.useCallback(() => {
    if (records.length === 0) {
      console.log('No data to download.');
      return;
    }

    const now = new Date();
    const timestamp = now.getTime();
    const filename = `clock_in_out_reports_${timestamp}.csv`;

    const headers = [
      'Employee Name',
      'Employee ID',
      'Date',
      'Clock In',
      'Clock Out',
      'Type',
      'Timestamp',
      'Latitude In',
      'Longitude In',
      'Latitude Out',
      'Longitude Out',
      'Phone Number',
    ];

    const csvRows = [
      headers.join(','),
      ...records.map(record => [
        record.employeeName,
        record.employeeId,
        record.date,
        record.clockIn,
        record.clockOut,
        record.inOutType,
        format(record.timestamp, 'yyyy-MM-dd HH:mm:ss'),
        record.locationIn?.lat ?? '',
        record.locationIn?.lng ?? '',
        record.locationOut?.lat ?? '',
        record.locationOut?.lng ?? '',
        record.phoneNumber,
      ].join(',')),
    ];

    const csvData = csvRows.join('\n');
    const blob = new Blob([csvData], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.setAttribute('href', url);
    a.setAttribute('download', filename);
    document.body.append(a);
    a.click();
    a.remove();
    window.URL.revokeObjectURL(url);
  }, [records]);

  React.useEffect(() => {
    if (companyId) {
      fetchRecords();
    }
  }, [companyId, fetchRecords]);

  return (
    <PageContainer margin={isMobile ? '10rem 0 0 8rem' : '10rem'}>
      <Typography variant={isMobile ? 'h5' : 'h4'} textAlign='center' sx={{ mb: 2 }}>
        Reports
      </Typography>

      <Container
        maxWidth={isMobile ? false : 'lg'}
        sx={{
          minWidth: isMobile ? 'unset' : '80rem',
          padding: isMobile ? '0 1rem' : '0',
        }}
      >
        <Card
          sx={{
            borderRadius: 2,
            boxShadow: '0 .2rem 1rem rgba(0,0,0,0.1)',
            p: isMobile ? 1 : 2,
          }}
        >
          {/* Filters */}
          <Stack spacing={2} sx={{ mb: 2 }}>
            <SearchInput
              value={searchQuery}
              onChange={handleSearch}
              placeholder='Search staff...'
            />
            <TimeFilter
              selectedFilter={selectedTimeFilter}
              onChange={handleTimeFilterChange}
            />
            <Button variant='outlined' onClick={handleOpenRangeFilter}>
              Filter by Date Range
            </Button>
          </Stack>
          <Button variant='contained' color='primary' style={{ marginBottom: '1.2rem' }} disabled={records.length === 0 } onClick={downloadCsv}>
              Download CSV
          </Button>
          <Table>
            <ReportsTable
              records={records}
              loading={isLoading}
              onViewDetails={handleViewDetails}
            />
          </Table>
        </Card>
      </Container>

      {/* Modal for Date Range Filter */}
      <Modal
        open={isRangeFilterOpen}
        onClose={handleCloseRangeFilter}
        title={'Filter by Date Range'}
        actions={<Button onClick={handleCloseRangeFilter}>Close</Button>}
      >
        <RangeFilter onFilterSubmit={handleDateRangeSubmit} />
      </Modal>

      {/* Modal for Record Details */}
      <ClockDetails
        open={isDetailsModalOpen}
        onClose={handleCloseDetailsModal}
        record={selectedRecordDetails}
      />
    </PageContainer>
  );
};

export default ReportsPage;
