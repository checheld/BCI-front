import * as React from 'react';
import {
  Box,
  CircularProgress,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableRow,
  Typography,
  IconButton,
  Container,
  Card,
} from '@mui/material';
import AddIcon from '@mui/icons-material/AddCircleOutlineOutlined';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/DeleteOutlineOutlined';
import PageContainer from '@/components/PageContainer';
import { ClockListModal } from '@/components/ClockListModal';
import api from '@/services/api/admin';
import { useAdminStore } from '@/services/store/adminStore/AdminStoreContext';

type ClockListFormData = {
  id?: string;
  companyId: string;
  shiftId: string;
  items: Array<{ label: string }>;
  enabled: boolean;
  header: string;
  body: string;
  footer: string;
  button: string;
  sections: string;
};

type ShiftOption = {
  value: string;
  label: string;
};

type ClockList = {
  id: string;
  companyId: string;
  shiftId: string;
  items: Array<{ label: string }>;
  enabled: boolean;
  header: string;
  body: string;
  footer: string;
  button: string;
  sections: string;
};

const formatTime = (timeString: string | Date) => {
  const date = typeof timeString === 'string' ? new Date(timeString) : timeString;

  if (Number.isNaN(date.getTime())) {
    console.error('Invalid date:', timeString);
    return 'Invalid Date';
  }

  return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
};

const ClockListPage = () => {
  const { company } = useAdminStore();
  const [isLoading, setIsLoading] = React.useState(true);
  const [clockLists, setClockLists] = React.useState<ClockList[]>([]);
  const [isModalOpen, setIsModalOpen] = React.useState(false);
  const [shiftOptions, setShiftOptions] = React.useState<ShiftOption[]>([]);
  const [selectedList, setSelectedList] = React.useState<ClockListFormData | undefined>(undefined);
  const companyId = company?.id ?? '';

  const fetchShiftOptions = async () => {
    try {
      const shifts = await api.shift.get.byCompany(companyId);
      const options = shifts.map(shift => ({
        value: shift.id,
        label: `${shift.name} (${formatTime(shift.startTime)} - ${formatTime(shift.endTime)})`,
      }));
      setShiftOptions(options);
    } catch (error) {
      if (error instanceof Error) {
        console.error('Failed to fetch shifts:', error.message);
      } else {
        console.error('Failed to fetch shifts:', 'An unknown error occurred');
      }

      setShiftOptions([]);
    }
  };

  const getClockLists = async () => {
    try {
      setIsLoading(true);
      await fetchShiftOptions();
      const lists: ClockList[] = await api.clockList.get.byCompany(companyId);
      setClockLists(lists);
    } catch (error) {
      if (error instanceof Error) {
        console.error('Failed to fetch clock lists:', error.message);
      } else {
        console.error('Failed to fetch clock lists:', 'An unknown error occurred');
      }
    } finally {
      setIsLoading(false);
    }
  };

  const handleSubmit = async (formData: ClockListFormData) => {
    try {
      if (formData.id) {
        // Update existing clock list
        await api.clockList.put.update(formData);
      } else {
        // Create new clock list
        const payload = {
          ...formData,
          companyId,
          shiftId: formData.shiftId,
        };
        await api.clockList.post.create(payload);
      }

      getClockLists();
    } catch (error) {
      console.error('Failed to save clock list:', error);
    }
  };

  const handleDelete = async (id: string) => {
    try {
      await api.clockList.delete(id);
      getClockLists();
    } catch (error) {
      console.error('Failed to delete clock list:', error);
    }
  };

  const handleEdit = (list: ClockList) => {
    console.log({ list });
    setSelectedList({
      id: list.id,
      companyId: list.companyId,
      shiftId: list.shiftId,
      items: list.items,
      enabled: list.enabled,
      header: list.header,
      body: list.body,
      footer: list.footer,
      button: list.button,
      sections: list.sections,
    });
    setIsModalOpen(true);
  };

  React.useEffect(() => {
    if (companyId) {
      getClockLists();
    }
  }, [companyId]);

  return (
    <PageContainer margin='10rem'>
      <Typography variant='h4' textAlign='center' sx={{ mb: 2 }}>
        Clock Lists
      </Typography>
      <Container maxWidth='sm' sx={{ minWidth: '80rem' }}>
        <Card
          sx={{
            borderRadius: 2,
            boxShadow: '0 .2rem 1rem rgba(0,0,0,0.1)',
            p: 2,
          }}
        >
          <Box sx={{ mb: 3, display: 'flex', alignItems: 'center' }}>
            <Typography variant='h6' sx={{ mb: 1 }}>
              Clock Lists
            </Typography>
            <IconButton
              onClick={() => {
                setSelectedList(undefined);
                setIsModalOpen(true);
              }}
              sx={{ ml: 'auto' }}
              aria-label='add new clock list'
            >
              <AddIcon fontSize='large' />
            </IconButton>
          </Box>

          {isLoading ? (
            <Box sx={{ display: 'flex', justifyContent: 'center', p: 4 }}>
              <CircularProgress />
            </Box>
          ) : (
            <Table>
              <TableHead>
                <TableRow>
                  <TableCell>ID</TableCell>
                  <TableCell>Items</TableCell>
                  <TableCell>Enabled</TableCell>
                  <TableCell>Actions</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {clockLists.length > 0 ? (
                  clockLists.map(list => (
                    <TableRow key={list.id}>
                      <TableCell>{list.id}</TableCell>
                      <TableCell>
                        {list.items.map((item, index) => (
                          <div key={index}>{item.label}</div>
                        ))}
                      </TableCell>
                      <TableCell>{list.enabled ? 'Yes' : 'No'}</TableCell>
                      <TableCell>
                        <IconButton
                          onClick={() => {
                            handleEdit(list);
                          }}
                          aria-label='edit'
                        >
                          <EditIcon />
                        </IconButton>
                        <IconButton
                          onClick={async () => handleDelete(list.id)}
                          aria-label='delete'
                        >
                          <DeleteIcon />
                        </IconButton>
                      </TableCell>
                    </TableRow>
                  ))
                ) : (
                  <TableRow>
                    <TableCell colSpan={4} align='center'>
                      No clock lists found.
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          )}
        </Card>
      </Container>

      <ClockListModal
        isOpen={isModalOpen}
        onClose={() => {
          setIsModalOpen(false);
          setSelectedList(undefined);
        }}
        onSubmit={handleSubmit}
        initialData={selectedList ?? undefined}
        shiftOptions={shiftOptions}
      />
    </PageContainer>
  );
};

export default ClockListPage;
