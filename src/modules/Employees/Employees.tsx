import * as React from 'react';
import { toast } from 'react-toastify';
import { type AxiosResponse } from 'axios';
import Container from '@mui/material/Container';
import Card from '@mui/material/Card';
import TableContainer from '@mui/material/TableContainer';
import Paper from '@mui/material/Paper';
import {
  Box,
  Button,
  CircularProgress,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableRow,
  Typography,
  TextField,
  Grid,
} from '@mui/material';
import HelpIcon from '@mui/icons-material/Help';
import IconButton from '@mui/material/IconButton';
import PersonAddIcon from '@mui/icons-material/PersonAddOutlined';
import CloseIcon from '@mui/icons-material/CloseOutlined';
import EditIcon from '@mui/icons-material/EditOutlined';
import CheckIcon from '@mui/icons-material/CheckOutlined';
import DeleteIcon from '@mui/icons-material/DeleteOutline';
import UploadFileIcon from '@mui/icons-material/FileUploadOutlined';
import SendIcon from '@mui/icons-material/SendOutlined';
import Tooltip from '@mui/material/Tooltip';
import PageContainer from '@/components/PageContainer';
import { type Iemployee } from '@/services/api/employee/employee.types';
import api from '@/services/api/admin';
import { useAdminStore } from '@/services/store/adminStore/AdminStoreContext';
import { QuickTipsModal } from '@/components/QuickTipsModal';

const Employees = () => {
  const { company, user } = useAdminStore();
  const [isLoading, setIsLoading] = React.useState(true);
  const [isQuickTipsOpen, setIsQuickTipsOpen] = React.useState(false);
  const [employees, setEmployees] = React.useState<Iemployee[]>([]);
  const [editingEmployeeId, setEditingEmployeeId] = React.useState<string | undefined>(undefined);
  const [editingEmployeeData, setEditingEmployeeData] = React.useState<{
    firstName: string;
    lastName: string;
    phoneNumber: string;
  }>({
    firstName: '',
    lastName: '',
    phoneNumber: '',
  });
  // State to hold new employee form data.
  const [newEmployee, setNewEmployee] = React.useState<{
    firstName: string;
    lastName: string;
    phoneNumber: string;
  }>({
    firstName: '',
    lastName: '',
    phoneNumber: '',
  });

  // Fetch employees from API.
  const getEmployees = async () => {
    try {
      const employees = await api.employee.get();
      setEmployees(employees);
      setIsLoading(false);
    } catch (error) {
      console.error('Employees failed:', error);
    }
  };

  // Handle edit action: activate edit mode and fill state with current values.
  const handleEdit = (employee: Iemployee) => {
    setEditingEmployeeId(employee.id);
    setEditingEmployeeData({
      firstName: employee.firstName,
      lastName: employee.lastName,
      phoneNumber: employee.phoneNumber,
    });
  };

  const handleDelete = async (id: string) => {
    try {
      await api.employee.delete(id);

      setEmployees(prevEmployees => prevEmployees.filter(emp => emp.id !== id));
    } catch (error) {
      console.error('Delete employee failed:', error);
    }
  };

  const handleSendInvite = async (id: string) => {
    try {
      const invite = await api.employee.post.sendInvite(id);

      if (invite.data.alreadySent) {
        toast.info('Invite was already sent to this employee.');
      } else {
        toast.success('Invite sent successfully.');
      }
    } catch (error) {
      console.error('Send invite employee failed:', error);
      toast.error(`Send invite employee failed ${error}`);
    }
  };

  const handleEditChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setEditingEmployeeData(prevData => {
      if (name === 'phoneNumber') {
        return { ...prevData, [name]: value.replaceAll(/\D/g, '') };
      }

      return { ...prevData, [name]: value };
    });
  };

  const handleSave = async (id: string) => {
    try {
      await api.employee.put.update({ ...editingEmployeeData, id });

      setEmployees(prevEmployees =>
        prevEmployees.map(emp =>
          emp.id === id
            ? { ...emp, ...editingEmployeeData }
            : emp,
        ),
      );
      setEditingEmployeeId(undefined);
    } catch (error) {
      console.error('Update employee failed:', error);
    }
  };

  const handleNewEmployeeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setNewEmployee(prevData => {
      if (name === 'phoneNumber') {
        return { ...prevData, [name]: value.replaceAll(/\D/g, '') };
      }

      return { ...prevData, [name]: value };
    });
  };

  const handleCreate = async () => {
    try {
      const createdEmployee = await api.employee.post.create({ ...newEmployee, companyId: company!.id });

      console.log(createdEmployee);
      setEmployees(prevEmployees => [...prevEmployees, createdEmployee]);
      setNewEmployee({
        firstName: '',
        lastName: '',
        phoneNumber: '',
      });
    } catch (error) {
      console.error('Create employee failed:', error);
    }
  };

  const handleCsvUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file || !company) {
      return;
    }

    const formData = new FormData();
    formData.append('file', file);
    formData.append('companyId', company.id);

    try {
      const newEmployees = await api.employee.post.bulk(formData);
      setEmployees(prev => [...prev, ...newEmployees]);
    } catch (error) {
      console.error('Bulk upload failed:', error);
    }
  };

  React.useEffect(() => {
    getEmployees();
  }, []);

  const isAddEmployeeDisabled = !newEmployee.firstName.trim() || !newEmployee.lastName.trim() || !newEmployee.phoneNumber.trim();

  return (
    <PageContainer margin='10rem'>
      <Box display='flex' justifyContent='center' alignItems='flex-start' sx={{ mb: '2rem' }}>
        <Typography variant='h4' sx={{ mr: '0.8rem' }}>
          Staff
        </Typography>
        <Tooltip title='Quick Tips' arrow>
          <IconButton
            size='small'
            onClick={() => {
              setIsQuickTipsOpen(true);
            }}
            sx={{ mt: '-0.8rem' }}
          >
            <HelpIcon fontSize='small' color='primary' />
          </IconButton>
        </Tooltip>
      </Box>
      <Container maxWidth='lg' sx={{ minWidth: '80rem' }}>
        <Card
          sx={{
            borderRadius: 2,
            boxShadow: '0 .2rem 1rem rgba(0,0,0,0.1)',
            p: 2,
          }}
        >
          <Box sx={{ mb: 3 }}>
            <Typography variant='h6' sx={{ mb: 1 }}>
              Add New Staff
            </Typography>
            <Grid container spacing={1} wrap='nowrap'>
              <Grid item sx={{ minWidth: 150 }}>
                <TextField
                  fullWidth
                  label='First Name'
                  name='firstName'
                  value={newEmployee.firstName}
                  onChange={handleNewEmployeeChange}
                  variant='outlined'
                  size='small'
                />
              </Grid>

              <Grid item sx={{ minWidth: 150 }}>
                <TextField
                  fullWidth
                  label='Last Name'
                  name='lastName'
                  value={newEmployee.lastName}
                  onChange={handleNewEmployeeChange}
                  variant='outlined'
                  size='small'
                />
              </Grid>

              <Grid item sx={{ minWidth: 150 }}>
                <TextField
                  fullWidth
                  label='Phone Number'
                  name='phoneNumber'
                  value={newEmployee.phoneNumber}
                  onChange={handleNewEmployeeChange}
                  variant='outlined'
                  size='small'
                  type='number'
                  onPaste={e => {
                    const pastedData = e.clipboardData.getData('text');
                    if (/\D/.test(pastedData)) {
                      e.preventDefault();
                      const numericPastedData = pastedData.replaceAll(/\D/g, '');
                      setNewEmployee(prev => ({ ...prev, phoneNumber: numericPastedData }));
                    }
                  }}
                />
              </Grid>

              <Grid item sx={{ minWidth: 100, display: 'flex', alignItems: 'center' }}>
                <Button
                  variant='outlined'
                  color='primary'
                  onClick={handleCreate}
                  disabled={isAddEmployeeDisabled}
                  sx={{ mr: 1 }}
                >
                  <Tooltip title='Add Staff'>
                    <PersonAddIcon />
                  </Tooltip>

                </Button>
                <Button
                  variant='outlined'
                  color='success'
                  sx={{ mr: 1 }}
                >
                  <Tooltip title='Send Invite On WhatsApp'>
                    <SendIcon />
                  </Tooltip>
                </Button>
              </Grid>

              <Grid item sx={{ minWidth: 120, display: 'flex', alignItems: 'center' }}>
                <Button
                  variant='outlined'
                  component='label'
                  sx={{ minWidth: 'fit-content' }}
                >
                  <Tooltip title='Upload CSV'>
                    <UploadFileIcon />
                  </Tooltip>
                  <input
                    type='file'
                    accept='.csv'
                    hidden
                    onChange={handleCsvUpload}
                  />
                </Button>
              </Grid>
            </Grid>
          </Box>

          {isLoading ? (
            <Box sx={{ display: 'flex', justifyContent: 'center', p: 4 }}>
              <CircularProgress />
            </Box>
          ) : (
            <TableContainer sx={{ borderRadius: 2 }} component={Paper}>
              <Table>
                <TableHead sx={{ backgroundColor: '#f5f5f5' }}>
                  <TableRow>
                    <TableCell sx={{ borderBottom: '.1rem solid #e0e0e0' }}>
                      First Name
                    </TableCell>
                    <TableCell sx={{ borderBottom: '.1rem solid #e0e0e0' }}>
                      Last Name
                    </TableCell>
                    <TableCell sx={{ borderBottom: '.1rem solid #e0e0e0' }}>
                      Phone Number
                    </TableCell>
                    <TableCell sx={{ borderBottom: '.1rem solid #e0e0e0' }}>
                      Actions
                    </TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {employees.map(employee => (
                    <TableRow key={employee.id}>
                      <TableCell sx={{ borderBottom: '.1rem solid #e0e0e0' }}>
                        {editingEmployeeId === employee.id ? (
                          <TextField
                            name='firstName'
                            value={editingEmployeeData.firstName}
                            onChange={handleEditChange}
                            variant='standard'
                          />
                        ) : (
                          employee.firstName
                        )}
                      </TableCell>
                      <TableCell sx={{ borderBottom: '.1rem solid #e0e0e0' }}>
                        {editingEmployeeId === employee.id ? (
                          <TextField
                            name='lastName'
                            value={editingEmployeeData.lastName}
                            onChange={handleEditChange}
                            variant='standard'
                          />
                        ) : (
                          employee.lastName
                        )}
                      </TableCell>
                      <TableCell sx={{ borderBottom: '.1rem solid #e0e0e0' }}>
                        {editingEmployeeId === employee.id ? (
                          <TextField
                            name='phoneNumber'
                            value={editingEmployeeData.phoneNumber}
                            onChange={handleEditChange}
                            variant='standard'
                            onPaste={e => {
                              const pastedData = e.clipboardData.getData('text');
                              if (/\D/.test(pastedData)) {
                                e.preventDefault();
                                const numericPastedData = pastedData.replaceAll(/\D/g, '');
                                setNewEmployee(prev => ({ ...prev, phoneNumber: numericPastedData }));
                              }
                            }}
                          />
                        ) : (
                          employee.phoneNumber
                        )}
                      </TableCell>
                      <TableCell sx={{ borderBottom: '.1rem solid #e0e0e0' }}>
                        {editingEmployeeId === employee.id ? (
                          <>
                            <Tooltip title='Save'>
                              <IconButton
                                color='success'
                                onClick={async () => handleSave(employee.id)}
                              >
                                <CheckIcon />
                              </IconButton>
                            </Tooltip>

                            <Tooltip title='Cancel'>
                              <IconButton
                                color='primary'
                                onClick={() => {
                                  setEditingEmployeeId(undefined);
                                }}
                              >
                                <CloseIcon />
                              </IconButton>
                            </Tooltip>
                          </>
                        ) : (
                          <>
                            <Tooltip title='Edit'>
                              <IconButton
                                color='primary'
                                onClick={() => {
                                  handleEdit(employee);
                                }}
                              >
                                <EditIcon />
                              </IconButton>
                            </Tooltip>

                            <Tooltip title='Delete'>
                              <IconButton
                                color='error'
                                onClick={async () => handleDelete(employee.id)}
                              >
                                <DeleteIcon />
                              </IconButton>
                            </Tooltip>

                            <Tooltip title='Send Invite On WhatsApp'>
                              <IconButton
                                onClick={async () => handleSendInvite(employee.id)}
                              >
                                <SendIcon />
                              </IconButton>
                            </Tooltip>
                          </>
                        )}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </TableContainer>
          )}
        </Card>
      </Container>
      <QuickTipsModal open={isQuickTipsOpen} onClose={() => {
        setIsQuickTipsOpen(false);
      }} />
    </PageContainer>
  );
};

export default Employees;
