import * as React from "react";
import { toast } from "react-toastify";
import { format, parseISO } from "date-fns";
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
  useTheme,
  useMediaQuery,
  Tooltip,
} from "@mui/material";
import AddIcon from "@mui/icons-material/AddCircleOutlineOutlined";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/DeleteOutlineOutlined";
import PageContainer from "@/components/PageContainer";
import { ClockListModal } from "@/components/ClockListModal";
import api from "@/services/api/admin";
import { useAdminStore } from "@/services/store/adminStore/AdminStoreContext";
import {
  type ClockListFormData,
  type ShiftOption,
  type ClockList,
} from "@/types/clockList";
import { type Iemployee } from "@/services/api/employee/employee.types";
import { type Place } from "@/types/location";
import AddTaskModal from "@/components/ClockListModal/AddTaskModal";
import SubmitModal from "@/components/SubmitModal/SubmitModal";

const ClockListPage = () => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));
  const isTablet = useMediaQuery(theme.breakpoints.between("sm", "md"));

  const { company } = useAdminStore();
  const [isLoading, setIsLoading] = React.useState(true);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = React.useState(false);
  const [deleteTaskId, setDeleteTaskId] = React.useState<null | string>(null);
  const [clockLists, setClockLists] = React.useState<ClockList[]>([]);
  const [isModalOpen, setIsModalOpen] = React.useState(false);
  const [shiftOptions, setShiftOptions] = React.useState<ShiftOption[]>([]);
  const [selectedList, setSelectedList] = React.useState<
    ClockListFormData | undefined
  >(undefined);
  const companyId = company?.id ?? "";

  const [locations, setLocations] = React.useState<Place[]>([]);
  const [employees, setEmployees] = React.useState<Iemployee[]>([]);

  const fetchLoacationsEmployeesShifts = React.useCallback(async () => {
    try {
      setIsLoading(true);
      const [locationsData, employeesData, shiftsData] = await Promise.all([
        api.place.get.byCompany(companyId),
        api.employee.get(),
        api.shift.get.byCompany(companyId),
      ]);

      const options = shiftsData.map((shift) => ({
        value: shift.id,
        label: `${shift.name} (${shift.dayOfWeek}: ${shift.startTime} - ${shift.endTime})`,
      }));

      setShiftOptions(options);
      setLocations(locationsData);
      setEmployees(employeesData);
    } catch (error) {
      if (error instanceof Error) {
        console.error("Failed to fetch locations shifts:", error.message);
      } else {
        console.error(
          "Failed to fetch locations shifts:",
          "An unknown error occurred"
        );
      }
    } finally {
      setIsLoading(false);
    }
  }, [companyId]);

  const fetchShifts = async (locationId?: string, employeeId?: string) => {
    try {
      const params = {
        locationId,
        employeeId,
      };

      const shiftsData = await api.shift.get.byCompany(companyId, params);
      const options = shiftsData.map((shift) => ({
        value: shift.id,
        label: `${shift.name} (${shift.dayOfWeek}: ${shift.startTime} - ${shift.endTime})`,
      }));

      setShiftOptions(options);
    } catch (error) {
      console.error("Failed to fetch shifts:", error);
    }
  };

  const getClockLists = async () => {
    try {
      setIsLoading(true);
      await fetchLoacationsEmployeesShifts();
      const lists: ClockList[] = await api.clockList.get.byCompany(companyId);
      setClockLists(lists);
      toast.success("Task lists loaded successfully");
    } catch (error) {
      const errorMessage =
        error instanceof Error ? error.message : "An unknown error occurred";
      toast.error(`Failed to fetch task lists: ${errorMessage}`);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSubmit = async (formData: ClockListFormData) => {
    try {
      if (formData.id) {
        await api.clockList.put.update(formData);
        toast.success("Task list updated successfully");
      } else {
        const payload = {
          ...formData,
          companyId,
          shiftId: formData.shiftId,
        };
        await api.clockList.post.create(payload);
        toast.success("Task list created successfully");
      }

      getClockLists();
    } catch (error) {
      const errorMessage =
        error instanceof Error ? error.message : "Failed to save task list";
      toast.error(errorMessage);
    }
  };

  const handleDelete = async (id: string) => {
    try {
      await api.clockList.delete(id);
      toast.success("Task list deleted successfully");
      getClockLists();
      handleCloseDeleteModal();
    } catch (error) {
      const errorMessage =
        error instanceof Error ? error.message : "Failed to delete task list";
      toast.error(errorMessage);
    }
  };

  const handleEdit = (list: ClockList) => {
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
    toast.info("Editing task list");
  };

  const handleOpenDeleteModal = () => {
    setIsDeleteModalOpen(true);
  };

  const handleCloseDeleteModal = () => {
    setIsDeleteModalOpen(false);
  };

  const renderedClockList = React.useMemo(() => {
    if (clockLists.length === 0) {
      return [
        <TableRow key={"Empty row"}>
          <TableCell colSpan={4} align='center'>
            No clock lists found.
          </TableCell>
        </TableRow>,
      ];
    }

    return clockLists.map((list) => (
      <TableRow key={list.id}>
        <TableCell>
          {list.items.map((item, index) => (
            <div key={index}>{item.label}</div>
          ))}
        </TableCell>
        <TableCell>{list.enabled ? "Yes" : "No"}</TableCell>
        <TableCell>
          <Tooltip title='Edit task'>
            <IconButton onClick={() => handleEdit(list)} aria-label='edit'>
              <EditIcon />
            </IconButton>
          </Tooltip>

          <Tooltip title='Delete task'>
            <IconButton
              onClick={async () => {
                handleOpenDeleteModal();
                setDeleteTaskId(list.id);
              }}
              aria-label='delete'
            >
              <DeleteIcon color='error' />
            </IconButton>
          </Tooltip>
        </TableCell>
      </TableRow>
    ));
  }, [clockLists, handleEdit, handleOpenDeleteModal, setDeleteTaskId]);

  React.useEffect(() => {
    if (companyId) {
      getClockLists();
    }
  }, [companyId]);

  return (
    <PageContainer margin={isMobile ? "10rem 0 0 8rem" : "10rem"}>
      <Typography
        variant={isMobile ? "h5" : "h4"}
        textAlign='center'
        sx={{ mb: 2 }}
      >
        Task List
      </Typography>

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
            overflowX: "auto",
          }}
        >
          <Box
            sx={{
              mb: isMobile ? 2 : 3,
              display: "flex",
              alignItems: "center",
              flexDirection: isMobile ? "column" : "row",
            }}
          >
            <Typography
              variant={isMobile ? "subtitle1" : "h6"}
              sx={{ mb: isMobile ? 1 : 0 }}
            >
              Task List
            </Typography>
            <IconButton
              onClick={() => {
                setSelectedList(undefined);
                setIsModalOpen(true);
                toast.info("Creating new task list");
              }}
              sx={{ ml: "auto" }}
              aria-label='add new clock list'
            >
              <AddIcon fontSize='large' color='success' />
            </IconButton>
          </Box>

          {isLoading ? (
            <Box sx={{ display: "flex", justifyContent: "center", p: 4 }}>
              <CircularProgress />
            </Box>
          ) : (
            <Table>
              <TableHead>
                <TableRow>
                  <TableCell>Items</TableCell>
                  <TableCell>Enabled</TableCell>
                  <TableCell>Actions</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>{renderedClockList}</TableBody>
            </Table>
          )}
        </Card>
      </Container>

      {/* <ClockListModal
        isOpen={isModalOpen}
        onClose={() => {
          setIsModalOpen(false);
          setSelectedList(undefined);
          toast.info('Task list editing cancelled');
        }}
        onSubmit={handleSubmit}
        initialData={selectedList ?? undefined}
        shiftOptions={shiftOptions}
        employees={employees}
        locations={locations}
        fetchShifts={fetchShifts}
      /> */}

      <AddTaskModal
        isOpen={isModalOpen}
        onClose={() => {
          setIsModalOpen(false);
          setSelectedList(undefined);
          toast.info("Task list editing cancelled");
        }}
        onSubmit={handleSubmit}
        initialData={selectedList ?? undefined}
        shiftOptions={shiftOptions}
        employees={employees}
        locations={locations}
        fetchShifts={fetchShifts}
      />
      <SubmitModal
        isOpen={isDeleteModalOpen}
        onClose={handleCloseDeleteModal}
        onSubmit={() => handleDelete(deleteTaskId!)}
        title='Are you sure you want to delete this task?'
        text='This will permanently delete the task from the system.
        It will also be removed from all your schedules.'
      />
    </PageContainer>
  );
};

export default ClockListPage;
