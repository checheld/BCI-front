import * as React from "react";
import { toast } from "react-toastify";
import { type AxiosResponse } from "axios";
import Container from "@mui/material/Container";
import Card from "@mui/material/Card";
import TableContainer from "@mui/material/TableContainer";
import Paper from "@mui/material/Paper";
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
  useTheme,
  useMediaQuery,
} from "@mui/material";
import HelpIcon from "@mui/icons-material/Help";
import IconButton from "@mui/material/IconButton";
import PersonAddIcon from "@mui/icons-material/PersonAddOutlined";
import CloseIcon from "@mui/icons-material/CloseOutlined";
import EditIcon from "@mui/icons-material/EditOutlined";
import CheckIcon from "@mui/icons-material/CheckOutlined";
import DeleteIcon from "@mui/icons-material/DeleteOutline";
import SendIcon from "@mui/icons-material/SendOutlined";
import CheckCircleOutlineIcon from "@mui/icons-material/CheckCircleOutline";
import RemoveCircleOutlineIcon from "@mui/icons-material/RemoveCircleOutline";
import Tooltip from "@mui/material/Tooltip";
import PageContainer from "@/components/PageContainer";
import { type Iemployee } from "@/services/api/employee/employee.types";
import api from "@/services/api/admin";
import { useAdminStore } from "@/services/store/adminStore/AdminStoreContext";
import { QuickTipsModal } from "@/components/QuickTipsModal";
import SubmitModal from "@/components/SubmitModal/SubmitModal";
import EmployeeModal, {
  IEmployeeFormData,
} from "@/components/EmployeeModal/EmployeeModal";
import PhoneNumberInput from "@/components/PhoneNumberInput/PhoneNumberInput";
import Link from "next/link";
import CsvGuidMOdal from "@/components/CsvGuidModal/CsvGuidModal";

import FileDownloadIcon from "@mui/icons-material/FileDownload";
import FileUploadIcon from "@mui/icons-material/FileUpload";
import FileDownloadOutlinedIcon from "@mui/icons-material/FileDownloadOutlined";
import FileUploadOutlinedIcon from "@mui/icons-material/FileUploadOutlined";

const Employees = () => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));
  const isTablet = useMediaQuery(theme.breakpoints.between("sm", "md"));

  const { company, user } = useAdminStore();
  const [openDeleteModal, setOpenDeleteModal] = React.useState(false);
  const [openGuidModal, setIsOpenGuidModal] = React.useState(false);
  const [openEmployeeModal, setOpenEmployeeModal] = React.useState(false);
  const [isLoading, setIsLoading] = React.useState(true);
  const [isQuickTipsOpen, setIsQuickTipsOpen] = React.useState(false);
  const [employees, setEmployees] = React.useState<Iemployee[]>([]);
  const [deleteEmployeeId, setDeleteEmployeeId] = React.useState<string | null>(
    null
  );
  const [editingEmployeeId, setEditingEmployeeId] = React.useState<
    string | undefined
  >(undefined);

  const [editingEmployeeData, setEditingEmployeeData] = React.useState<{
    firstName: string;
    lastName: string;
    phoneNumber: string;
  }>({
    firstName: "",
    lastName: "",
    phoneNumber: "",
  });

  const [newEmployee, setNewEmployee] = React.useState<{
    firstName: string;
    lastName: string;
    phoneNumber: string;
  }>({
    firstName: "",
    lastName: "",
    phoneNumber: "",
  });

  const [errors, setErrors] = React.useState({
    firstName: "",
    lastName: "",
    phoneNumber: "",
  });
  // Fetch employees from API.

  const validatePhoneNumber = (phoneNumber: string) => {
    if (!phoneNumber.trim()) {
      return "Phone number is required.";
    }

    if (phoneNumber.length < 7) {
      return "Phone number is too short";
    }

    if (phoneNumber.length > 15) {
      return "Phone number is too long";
    }

    return "";
  };

  const validateName = (name: string) => {
    if (!name.trim()) {
      return "Name is required.";
    }

    return "";
  };

  const getEmployees = async () => {
    try {
      setIsLoading(true);
      const employees = await api.employee.get();
      setEmployees(employees);
      console.log("FETCH");
      toast.success("Employees loaded successfully");
    } catch (error) {
      console.error("Employees failed:", error);
      toast.error("Failed to load employees");
    } finally {
      setIsLoading(false);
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
    toast.info("Editing employee");
  };

  const handlePhoneChange = (phone: string) => {
    setNewEmployee((prev) => ({ ...prev, phoneNumber: phone }));

    if (errors.phoneNumber) {
      setErrors((prev) => ({ ...prev, phoneNumber: "" }));
    }
  };

  const handleDelete = async (id: string) => {
    try {
      await api.employee.delete(id);
      setEmployees((prevEmployees) =>
        prevEmployees.filter((emp) => emp.id !== id)
      );
      toast.success("Employee deleted successfully");
      handleCloseDeleteModal();
    } catch (error) {
      console.error("Delete employee failed:", error);
      toast.error("Failed to delete employee");
    }
  };

  const handleSendInvite = async (id: string) => {
    try {
      const invite = await api.employee.post.sendInvite(id);
      if (invite.data.alreadySent) {
        toast.info("Invite was already sent to this employee");
      } else {
        toast.success("Invite sent successfully");
      }
    } catch (error) {
      console.error("Send invite employee failed:", error);
      toast.error("Failed to send invite");
    }
  };

  // const handleEditChange = (e: React.ChangeEvent<HTMLInputElement>) => {
  //   const { name, value } = e.target;
  //   setEditingEmployeeData((prevData) => {
  //     if (name === "phoneNumber") {
  //       return { ...prevData, [name]: value.replaceAll(/\D/g, "") };
  //     }

  //     return { ...prevData, [name]: value };
  //   });
  // };

  const handleCloseDeleteModal = () => {
    setOpenDeleteModal(false);
  };

  const handleOpenDeleteModal = () => {
    setOpenDeleteModal(true);
  };

  const handleCloseEmployeeModal = () => {
    setOpenEmployeeModal(false);
  };

  const handleOpenEmployeeModal = () => {
    setOpenEmployeeModal(true);
  };

  const handleNewEmployeeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setNewEmployee((prev) => ({
      ...prev,
      [name]: name === "phoneNumber" ? value.replaceAll(/\D/g, "") : value,
    }));
    if (value) {
      setErrors((prev) => ({
        ...prev,
        [name]:
          name === "firstName" || name === "lastName"
            ? validateName(value)
            : validatePhoneNumber(value),
      }));
    } else {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  const handleSave = async (id: string, data: IEmployeeFormData) => {
    setIsLoading(true);
    const nameError = validateName(data.firstName);
    const lastNameError = validateName(data.lastName);
    const phoneNumberError = validatePhoneNumber(data.phoneNumber);

    if (nameError || lastNameError || phoneNumberError) {
      setErrors({
        firstName: nameError,
        lastName: lastNameError,
        phoneNumber: phoneNumberError,
      });
      toast.error(errors.phoneNumber);
      setIsLoading(false);
      return;
    }
    try {
      await api.employee.put.update({ ...data, id });
      setEmployees((prevEmployees) =>
        prevEmployees.map((emp) => (emp.id === id ? { ...emp, ...data } : emp))
      );
      setEditingEmployeeId(undefined);
      toast.success("Employee updated successfully");
      handleCloseEmployeeModal();
      setIsLoading(false);
    } catch (error) {
      console.error("Update employee failed:", error);
      toast.error("Failed to update employee");
    }
  };

  const handleCreate = async () => {
    const validationErrors = {
      firstName: validateName(newEmployee.firstName),
      lastName: validateName(newEmployee.lastName),
      phoneNumber: validatePhoneNumber(newEmployee.phoneNumber),
    };

    setErrors(validationErrors);

    if (Object.values(validationErrors).some(Boolean)) {
      toast.error("Please fix validation errors");
      return;
    }

    try {
      const createdEmployee = await api.employee.post.create({
        ...newEmployee,
        companyId: company!.id,
      });
      setEmployees((prevEmployees) => [...prevEmployees, createdEmployee]);
      setNewEmployee({
        firstName: "",
        lastName: "",
        phoneNumber: "",
      });
      toast.success("Employee created successfully");
    } catch (error) {
      console.error("Create employee failed:", error);
      toast.error("Failed to create employee");
    }
  };

  const handleCsvUpload = async (
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    const file = event.target.files?.[0];
    if (!file || !company) {
      toast.warning("No file selected");
      return;
    }

    const formData = new FormData();
    formData.append("file", file);
    formData.append("companyId", company.id);

    try {
      const newEmployees = await api.employee.post.bulk(formData);
      setEmployees((prev) => [...prev, ...newEmployees]);
      toast.success(`${newEmployees.length} employees added from CSV`);
    } catch (error) {
      console.error("Bulk upload failed:", error);
      toast.error("Failed to upload CSV");
    }
  };

  const handleOpenGuidModal = () => {
    setIsOpenGuidModal(true);
  };

  const handleCloseGuidModal = () => {
    setIsOpenGuidModal(false);
  };

  React.useEffect(() => {
    getEmployees();
  }, []);

  const isAddEmployeeDisabled =
    !newEmployee.firstName.trim() ||
    !newEmployee.lastName.trim() ||
    !newEmployee.phoneNumber.trim() ||
    !!errors.firstName ||
    !!errors.lastName ||
    !!errors.phoneNumber;

  return (
    <PageContainer margin={isMobile ? "10rem 0 1rem 8rem" : "10rem"}>
      <Box
        display='flex'
        justifyContent='center'
        alignItems='flex-start'
        sx={{ mb: isMobile ? "1rem" : "2rem" }}
      >
        <Typography variant={isMobile ? "h5" : "h4"} sx={{ mr: "0.8rem" }}>
          Staff
        </Typography>
        <Tooltip title='Quick Tips' arrow>
          <IconButton
            size='small'
            onClick={() => {
              setIsQuickTipsOpen(true);
            }}
            sx={{ mt: isMobile ? "0" : "-0.8rem" }}
          >
            <HelpIcon fontSize='small' color='primary' />
          </IconButton>
        </Tooltip>
      </Box>

      <Container
        maxWidth={isMobile ? false : "lg"}
        sx={{
          minWidth: isMobile ? "unset" : "80rem",
          padding: isMobile ? "0 1rem" : "0",
        }}
      >
        <Card
          sx={{
            borderRadius: 2,
            boxShadow: "0 .2rem 1rem rgba(0,0,0,0.1)",
            p: isMobile ? 1 : 2,
          }}
        >
          <Box sx={{ mb: isMobile ? 1 : 1 }}>
            <Typography variant={isMobile ? "subtitle1" : "h6"} sx={{ mb: 1 }}>
              Add New Staff
            </Typography>
            <Grid container spacing={1} direction={isMobile ? "column" : "row"}>
              <Grid
                item
                xs={isMobile ? 12 : 4}
                sx={{ minWidth: isMobile ? "unset" : 150 }}
              >
                <TextField
                  fullWidth
                  label='First Name'
                  name='firstName'
                  value={newEmployee.firstName}
                  onChange={handleNewEmployeeChange}
                  variant='outlined'
                  placeholder='Enter employee First Name'
                  //size='small'
                  InputLabelProps={{ shrink: true }}
                  error={!!errors.firstName}
                  helperText={errors.firstName}
                />
              </Grid>

              <Grid
                item
                xs={isMobile ? 12 : 4}
                sx={{ minWidth: isMobile ? "unset" : 150 }}
              >
                <TextField
                  fullWidth
                  label='Last Name'
                  name='lastName'
                  value={newEmployee.lastName}
                  onChange={handleNewEmployeeChange}
                  variant='outlined'
                  //size='small'
                  InputLabelProps={{ shrink: true }}
                  placeholder='Enter employee Last Name'
                  error={!!errors.lastName}
                  helperText={errors.lastName}
                />
              </Grid>

              <Grid
                item
                xs={isMobile ? 12 : 4}
                sx={{ minWidth: isMobile ? "unset" : 150 }}
              >
                <PhoneNumberInput
                  value={newEmployee.phoneNumber}
                  onChange={handlePhoneChange}
                  error={errors.phoneNumber}
                />
              </Grid>

              <Grid
                item
                xs={isMobile ? 12 : "auto"}
                sx={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: isMobile ? "space-between" : "flex-start",
                  gap: 1,
                  mt: isMobile ? 1 : 0,
                }}
              >
                <Button
                  variant='outlined'
                  color='primary'
                  onClick={handleCreate}
                  disabled={isAddEmployeeDisabled}
                  size={isMobile ? "small" : "medium"}
                >
                  <Tooltip title='Add Staff'>
                    <Box display='flex' alignItems='center'>
                      <PersonAddIcon fontSize={isMobile ? "small" : "medium"} />
                      {isMobile && <Box ml={0.5}>Add</Box>}
                    </Box>
                  </Tooltip>
                </Button>

                <Button
                  variant='outlined'
                  color='success'
                  size={isMobile ? "small" : "medium"}
                >
                  <Tooltip title='Send Invite On WhatsApp'>
                    <Box display='flex' alignItems='center'>
                      <SendIcon fontSize={isMobile ? "small" : "medium"} />
                      {isMobile && <Box ml={0.5}>Invite</Box>}
                    </Box>
                  </Tooltip>
                </Button>

                <Button
                  variant='outlined'
                  component='label'
                  size={isMobile ? "small" : "medium"}
                >
                  <Tooltip title='Upload CSV'>
                    <Box display='flex' alignItems='center'>
                      Upload CSV
                      {/* <FileUploadOutlinedIcon
                        fontSize={isMobile ? "small" : "medium"}
                      /> */}
                      {isMobile && <Box ml={0.5}>CSV</Box>}
                    </Box>
                  </Tooltip>
                  <input
                    type='file'
                    accept='.csv'
                    hidden
                    onChange={handleCsvUpload}
                  />
                </Button>
                <Tooltip title='Download example CSV'>
                  <a href='/CSV_Example.csv' download>
                    <Button
                      variant='outlined'
                      component='label'
                      size={isMobile ? "small" : "medium"}
                      onClick={handleOpenGuidModal}
                    >
                      Download CSV
                      <Box display='flex' alignItems='center'>
                        {/* <FileDownloadOutlinedIcon
                          fontSize={isMobile ? "small" : "medium"}
                        /> */}
                        {isMobile && <Box ml={0.5}>CSV</Box>}
                      </Box>
                    </Button>
                  </a>
                </Tooltip>
              </Grid>
            </Grid>
          </Box>

          {isLoading ? (
            <Box sx={{ display: "flex", justifyContent: "center", p: 4 }}>
              <CircularProgress />
            </Box>
          ) : (
            <TableContainer
              sx={{
                borderRadius: 2,
                maxWidth: "100%",
                overflowX: "auto",
                mt: 3,
              }}
              // component={Paper}
            >
              <Table size={isMobile ? "small" : "medium"}>
                <TableHead sx={{ backgroundColor: "#fffdfd" }}>
                  <TableRow>
                    <TableCell sx={{ borderBottom: ".1rem solid #e0e0e0" }}>
                      First Name
                    </TableCell>
                    {!isMobile && (
                      <TableCell sx={{ borderBottom: ".1rem solid #e0e0e0" }}>
                        Last Name
                      </TableCell>
                    )}
                    <TableCell sx={{ borderBottom: ".1rem solid #e0e0e0" }}>
                      Phone
                    </TableCell>
                    {!isMobile && (
                      <TableCell sx={{ borderBottom: ".1rem solid #e0e0e0" }}>
                        Invite Sent
                      </TableCell>
                    )}
                    {!isMobile && (
                      <TableCell sx={{ borderBottom: ".1rem solid #e0e0e0" }}>
                        TOS Accepted
                      </TableCell>
                    )}
                    <TableCell sx={{ borderBottom: ".1rem solid #e0e0e0" }}>
                      Actions
                    </TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {employees.map((employee) => (
                    <TableRow key={employee.id}>
                      <TableCell sx={{ borderBottom: ".1rem solid #e0e0e0" }}>
                        {/* {editingEmployeeId === employee.id ? (
                          <TextField
                            name='firstName'
                            value={editingEmployeeData.firstName}
                            onChange={handleEditChange}
                            variant='standard'
                            size={isMobile ? "small" : "medium"}
                            fullWidth
                          />
                        ) : (
                          employee.firstName
                        )} */}
                        {employee.firstName}
                      </TableCell>
                      {!isMobile && (
                        <TableCell sx={{ borderBottom: ".1rem solid #e0e0e0" }}>
                          {/* {editingEmployeeId === employee.id ? (
                            <TextField
                              name='lastName'
                              value={editingEmployeeData.lastName}
                              onChange={handleEditChange}
                              variant='standard'
                              size={isMobile ? "small" : "medium"}
                              fullWidth
                            />
                          ) : (
                            employee.lastName
                          )} */}
                          {employee.lastName}
                        </TableCell>
                      )}
                      <TableCell sx={{ borderBottom: ".1rem solid #e0e0e0" }}>
                        {/* {editingEmployeeId === employee.id ? (
                          <TextField
                            name='phoneNumber'
                            value={editingEmployeeData.phoneNumber}
                            onChange={() => console.log("Test")}
                            variant='standard'
                            size={isMobile ? "small" : "medium"}
                            fullWidth
                            onPaste={(e) => {
                              const pastedData =
                                e.clipboardData.getData("text");
                              if (/\D/.test(pastedData)) {
                                e.preventDefault();
                                const numericPastedData = pastedData.replaceAll(
                                  /\D/g,
                                  ""
                                );
                                setNewEmployee((prev) => ({
                                  ...prev,
                                  phoneNumber: numericPastedData,
                                }));
                              }
                            }}
                          />
                        ) : ( */}
                        {employee.phoneNumber}
                        {/* )} */}
                      </TableCell>
                      {!isMobile && (
                        <TableCell
                          sx={{
                            borderBottom: ".1rem solid #e0e0e0",
                            textAlign: "center",
                          }}
                        >
                          {employee.inviteSent ? (
                            <CheckCircleOutlineIcon
                              color='success'
                              fontSize={isMobile ? "small" : "medium"}
                            />
                          ) : (
                            <RemoveCircleOutlineIcon
                              color='error'
                              fontSize={isMobile ? "small" : "medium"}
                            />
                          )}
                        </TableCell>
                      )}
                      {!isMobile && (
                        <TableCell
                          sx={{
                            borderBottom: ".1rem solid #e0e0e0",
                            textAlign: "center",
                          }}
                        >
                          {employee.acceptedTos ? (
                            <CheckCircleOutlineIcon
                              color='success'
                              fontSize={isMobile ? "small" : "medium"}
                            />
                          ) : (
                            <RemoveCircleOutlineIcon
                              color='error'
                              fontSize={isMobile ? "small" : "medium"}
                            />
                          )}
                        </TableCell>
                      )}
                      <TableCell sx={{ borderBottom: ".1rem solid #e0e0e0" }}>
                        {/* {editingEmployeeId === employee.id ? (
                          <>
                            <Tooltip title='Save'>
                              <IconButton
                                color='success'
                                onClick={handleOpenEmployeeModal}
                                size={isMobile ? "small" : "medium"}
                              >
                                <CheckIcon
                                  fontSize={isMobile ? "small" : "medium"}
                                />
                              </IconButton>
                            </Tooltip>

                            <Tooltip title='Cancel'>
                              <IconButton
                                color='primary'
                                onClick={() => {
                                  setEditingEmployeeId(undefined);
                                }}
                                size={isMobile ? "small" : "medium"}
                              >
                                <CloseIcon
                                  fontSize={isMobile ? "small" : "medium"}
                                />
                              </IconButton>
                            </Tooltip>
                          </>
                        ) : ( */}
                        <>
                          <Tooltip title='Edit'>
                            <IconButton
                              color='primary'
                              onClick={() => {
                                handleOpenEmployeeModal();
                                handleEdit(employee);
                              }}
                              size={isMobile ? "small" : "medium"}
                            >
                              <EditIcon
                                fontSize={isMobile ? "small" : "medium"}
                              />
                            </IconButton>
                          </Tooltip>

                          <Tooltip title='Delete'>
                            <IconButton
                              color='error'
                              onClick={() => {
                                handleOpenDeleteModal();
                                setDeleteEmployeeId(employee.id);
                              }}
                              size={isMobile ? "small" : "medium"}
                            >
                              <DeleteIcon
                                fontSize={isMobile ? "small" : "medium"}
                              />
                            </IconButton>
                          </Tooltip>

                          <Tooltip title='Send Invite On WhatsApp'>
                            <IconButton
                              onClick={async () =>
                                handleSendInvite(employee.id)
                              }
                              size={isMobile ? "small" : "medium"}
                            >
                              <SendIcon
                                fontSize={isMobile ? "small" : "medium"}
                              />
                            </IconButton>
                          </Tooltip>
                        </>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </TableContainer>
          )}
        </Card>
      </Container>
      <SubmitModal
        isOpen={openDeleteModal}
        onClose={handleCloseDeleteModal}
        onSubmit={() => handleDelete(deleteEmployeeId!)}
        title='Are you sure you want to remove this employee?'
        text='
          This will permanently delete the employee from the system.
          Their past shifts will remain, but will no longer be associated with this employee.
        '
      />
      <EmployeeModal
        employeeId={editingEmployeeId}
        isOpen={openEmployeeModal}
        onClose={handleCloseEmployeeModal}
        onSubmit={handleSave}
        employee={editingEmployeeData}
      />
      <QuickTipsModal
        open={isQuickTipsOpen}
        onClose={() => {
          setIsQuickTipsOpen(false);
        }}
      />
      <CsvGuidMOdal open={openGuidModal} onClose={handleCloseGuidModal} />
    </PageContainer>
  );
};

export default Employees;
