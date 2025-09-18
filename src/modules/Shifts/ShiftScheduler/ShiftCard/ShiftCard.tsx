import * as React from "react";
import { Draggable } from "react-beautiful-dnd";
import { toast } from "react-toastify";
import {
  Avatar,
  Typography,
  IconButton,
  Menu,
  MenuItem,
  Box,
  Chip,
} from "@mui/material";
import ChatBubbleOutlineIcon from "@mui/icons-material/ChatBubbleOutline";
import MoreHorizIcon from "@mui/icons-material/MoreHoriz";
import DeleteOutlineIcon from "@mui/icons-material/DeleteOutline";
import QueueIcon from "@mui/icons-material/QueueOutlined";
import DashboardIcon from "@mui/icons-material/DashboardOutlined";
import AddIcon from "@mui/icons-material/AddOutlined";
import EditIcon from "@mui/icons-material/EditOutlined";
import { differenceInMinutes, format, parseISO } from "date-fns";
import moment from "moment";
import * as styled from "./ShiftCardStyles";
import { type AssignedShift, type ClockInOutData } from "@/types/shift";
import { timeStringToDate } from "@/utils/timeStringToDate";
import { getShiftBasicStatusColor } from "@/utils/statusColorShifts";
import SubmitModal from "@/components/SubmitModal/SubmitModal";
import { scrollToLocation } from "@/services/utils/autoScroll";

type ShiftForm = {
  name: string;
  employeeId: string;
  locationId: string;
  date: string;
  dayOfWeek: string;
  startTime: string;
  endTime: string;
};

enum ShiftStatus {
  Late = "late",
  Clockin = "clockin",
  Ontime = "ontime",
}

type ShiftCardProps = {
  shift: AssignedShift;
  index: number;
  weeklyHoursAccumulated?: Record<string, number>;
  onDelete: (assignmentId: string) => void;
  onEdit?: (shift: AssignedShift) => void;
};

const getShiftStatusInfo = (
  shift: AssignedShift
): { status?: ShiftStatus; onTimeDifferenceText?: string } => {
  const today = moment().format("YYYY-MM-DD");
  const shiftDate = moment(shift.date).format("YYYY-MM-DD");
  const isTodayOrEarlier = moment(shiftDate).isSameOrBefore(today);
  const shiftStartTime = moment(
    `${shiftDate} ${shift.startTime}`,
    "YYYY-MM-DD HH:mm"
  );
  const hasStartTimePassed = moment().isSameOrAfter(shiftStartTime);
  const clockIn = shift.clockIn;
  const clockOut = shift.clockOut;
  let status: ShiftStatus | undefined;
  let onTimeDifferenceText: string | undefined;

  getShiftBasicStatusColor("clockin", shift);

  if (
    isTodayOrEarlier &&
    shift.clockIn &&
    clockIn &&
    Object.keys(clockIn).length > 0
  ) {
    status = ShiftStatus.Ontime;
    onTimeDifferenceText = ShiftStatus.Ontime;

    if (!clockIn && !clockOut) {
      status = ShiftStatus.Late;
      onTimeDifferenceText = ShiftStatus.Late;
    } else if (clockIn && clockOut) {
      const clockInDiff = clockIn.differenceMinutes ?? 0;
      const clockOutDiff = clockOut.differenceMinutes ?? 0;

      if (clockInDiff > 0 && clockOutDiff < 0) {
        status = ShiftStatus.Late;
        onTimeDifferenceText = "Late";
      }
    }
  } else if (isTodayOrEarlier && hasStartTimePassed) {
    status = ShiftStatus.Late;
    onTimeDifferenceText = ShiftStatus.Late;
  }

  return { status, onTimeDifferenceText };
};

const getStatusText = (status: ShiftStatus | undefined): string => {
  switch (status) {
    case ShiftStatus.Late: {
      return "Late";
    }

    case ShiftStatus.Clockin: {
      return "Clocking In";
    }

    case ShiftStatus.Ontime: {
      return "On Time";
    }

    default: {
      return "No Status";
    }
  }
};

const ShiftCard = ({
  shift,
  index,
  weeklyHoursAccumulated,
  onDelete,
  onEdit,
}: ShiftCardProps) => {
  const [isOpenDeleteModal, setIsOpenDeleteModal] = React.useState(false);
  const employeeName =
    shift.employeeName == "undefined undefined"
      ? "No employee"
      : shift.employeeName;

  const handleEdit = () => {
    //console.log("Editing shift:", shift);
    if (onEdit) {
      onEdit(shift);
    }
  };

  const handleInternalDelete = () => {
    handleMenuClose();
    onDelete(shift.assignmentId);
    window.location.hash = "";
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        if (shift.locationId) {
          window.location.hash = shift.locationId;
          scrollToLocation(shift.locationId);
        }
      });
    });
    handleCloseDeleteModal();
  };

  const openWhatsApp = (phoneNumber: string | undefined) => {
    handleMenuClose();
    if (phoneNumber) {
      const whatsappUrl = `https://wa.me/${phoneNumber}`;
      window.open(whatsappUrl, "_blank", "noopener,noreferrer");
    }
  };

  const handleOpenDeleteModal = () => {
    setIsOpenDeleteModal(true);
  };

  const handleCloseDeleteModal = () => {
    setIsOpenDeleteModal(false);
  };

  // const handleViewMore = () => {
  //   console.log("View more for shift:", shift);
  // };

  // In ShiftCard.tsx
  const handleCopyShift = async () => {
    handleMenuClose();
    // Create a copy of the shift data matching ShiftForm
    const shiftToCopy: ShiftForm = {
      name: shift.name || shift.employeeName || "Shift",
      employeeId: shift.employeeId,
      locationId: shift.locationId ?? "",
      date: shift.date,
      dayOfWeek: format(parseISO(shift.date), "EEEE"),
      startTime: shift.startTime,
      endTime: shift.endTime,
    };

    try {
      await navigator.clipboard.writeText(JSON.stringify(shiftToCopy));
      console.log("Shift copied to clipboard:", shiftToCopy);
      toast.success("Shift copied to clipboard");
    } catch (error) {
      console.error("Failed to copy shift:", error);
      toast.error("Failed to copy shift");
    }
  };

  const [anchorEl, setAnchorEl] = React.useState<HTMLElement | undefined>(
    undefined
  );
  const openMenu = Boolean(anchorEl);
  const handleMenuClick = (event: React.MouseEvent<HTMLElement>) => {
    setAnchorEl(event.currentTarget);
  };

  const handleMenuClose = () => {
    setAnchorEl(undefined);
  };

  const startTimeDate = timeStringToDate(shift.startTime);
  const endTimeDate = timeStringToDate(shift.endTime);
  const totalMinutes = differenceInMinutes(endTimeDate, startTimeDate);
  const hours = Math.floor(totalMinutes / 60);
  const minutes = totalMinutes % 60;

  const today = moment().format("YYYY-MM-DD");
  const shiftDate = moment(shift.date).format("YYYY-MM-DD");
  const isToday = moment(shiftDate).isSame(today);

  const clockIn: ClockInOutData | undefined = shift.clockIn;
  const clockOut: ClockInOutData | undefined = shift.clockOut;

  const { status, onTimeDifferenceText } = React.useMemo(
    () => getShiftStatusInfo(shift),
    [shift]
  );
  const statusText = React.useMemo(() => getStatusText(status), [status]);

  const getStatusColor = (
    status: ShiftStatus | undefined,
    onTimeDifferenceText: string | undefined
  ): string => {
    if (status === ShiftStatus.Late) {
      return "#b71c1c";
    }

    if (onTimeDifferenceText?.startsWith("Late")) {
      return "#f44336";
    }

    if (onTimeDifferenceText?.startsWith("Clock Out Early")) {
      return "#f44336";
    }

    return "#1b5e20";
  };

  const employeeWeeklyTotalMinutes =
    shift.employeeId && weeklyHoursAccumulated
      ? weeklyHoursAccumulated[shift.employeeId] || 0
      : 0;

  shift.weeklyHoursAccumulated = employeeWeeklyTotalMinutes;

  return (
    <Draggable draggableId={shift.assignmentId} index={index}>
      {(provided, snapshot) => (
        <styled.ShiftCardContainer
          ref={provided.innerRef as React.RefObject<HTMLDivElement>}
          {...provided.draggableProps}
          {...provided.dragHandleProps}
          isDragging={snapshot.isDragging as boolean}
          style={{
            ...(provided.draggableProps.style as React.CSSProperties),
            backgroundColor: snapshot.isDragging
              ? "#a5d6a7"
              : status === ShiftStatus.Late && isToday
                ? "#ffffff"
                : "#ffffff",
            color:
              status === ShiftStatus.Late && isToday ? "#b71c1c" : "#1b5e20",
            border: `3px solid ${status === ShiftStatus.Late && isToday ? "#ef9a9a" : "#a5d6a7"}`,
            boxShadow: `0px 0px 10px 2px ${status === ShiftStatus.Late && isToday ? "#ef9a9a" : "#fff"}`,
          }}
        >
          <styled.Header>
            <styled.AvatarContainer>
              <Avatar
                alt='Picture'
                src={shift.employeePicture ?? undefined}
                sx={{
                  width: "3.2rem",
                  height: "3.2rem",
                  mr: "0.4rem",
                  backgroundColor:
                    status === ShiftStatus.Late ? "#f44336" : undefined,
                }}
              >
                {shift.employeePicture
                  ? null
                  : shift.employeeName.charAt(0).toUpperCase()}
              </Avatar>
            </styled.AvatarContainer>

            {/* NAME BAR  */}
            <Box display={"flex"} flexDirection={"column"}>
              <styled.TimeInfo>
                <Typography
                  variant='subtitle2'
                  maxWidth={"100px"}
                  overflow={"hidden"}
                  noWrap
                >
                  {employeeName}
                </Typography>

                {/* STATUS CHIP */}
                <Chip
                  size='small'
                  label={statusText}
                  sx={{
                    color: getStatusColor(status, onTimeDifferenceText),
                    textTransform: "uppercase",
                    fontSize: "12px",
                    fontWeight: "500",
                  }}
                />
              </styled.TimeInfo>
            </Box>
            <IconButton
              onClick={handleMenuClick}
              aria-label='chat with employee'
              size='small'
              // disabled={!shift.phoneNumber}
            >
              <MoreHorizIcon />
            </IconButton>
          </styled.Header>

          <styled.Footer>
            <styled.InfoContainer>
              <Typography variant='body2' fontSize={"small"}>
                <styled.SmallLabel>Plan:</styled.SmallLabel>
                <span
                  style={{ fontWeight: "bold" }}
                >{`${shift.startTime} - ${shift.endTime}`}</span>
                <styled.SmallLabel>{" PST"}</styled.SmallLabel>
              </Typography>
              <Typography variant='body2' style={{ opacity: 0.7 }}>
                <styled.SmallLabel>Real:</styled.SmallLabel>
                <span style={{ fontWeight: "bold" }}>
                  {clockIn ? (
                    <span
                      style={{
                        color: getShiftBasicStatusColor("clockin", shift),
                      }}
                    >
                      {clockIn?.time ? `${clockIn.time}` : ""}
                    </span>
                  ) : (
                    ""
                  )}
                  {" - "}
                  {clockOut ? (
                    <span
                      style={{
                        color: getShiftBasicStatusColor("clockout", shift),
                      }}
                    >
                      {clockOut?.time ? `${clockOut.time}` : ""}
                    </span>
                  ) : (
                    ""
                  )}
                </span>{" "}
                <styled.SmallLabel>{" PST"}</styled.SmallLabel>
              </Typography>
            </styled.InfoContainer>
            <styled.OnTimeInfo></styled.OnTimeInfo>
          </styled.Footer>
          <styled.Footer>
            <styled.TimeInfo>
              <Typography variant='caption' sx={{ mt: "0.4rem" }}>
                {"Total "}
                <span
                  style={{
                    color: getShiftBasicStatusColor("total-day", shift),
                  }}
                >
                  Day:<b>{`${hours}h ${minutes}m`}</b>
                </span>
              </Typography>
            </styled.TimeInfo>
            <styled.OnTimeInfo>
              <styled.TimeInfo>
                <Typography variant='caption' sx={{ mt: "0.4rem" }}>
                  <span
                    style={{
                      color: getShiftBasicStatusColor("total-week", shift),
                    }}
                  >
                    Week:{" "}
                    <b>{`${Math.floor(employeeWeeklyTotalMinutes / 60)}h`}</b>
                  </span>
                </Typography>

                {/* MENU BAR //TODO Вынести в отдельный компонент */}

                <Menu
                  id={`shift-menu-${shift.assignmentId}`}
                  anchorEl={anchorEl}
                  open={openMenu}
                  onClose={handleMenuClose}
                  MenuListProps={{
                    "aria-labelledby": "basic-button",
                  }}
                >
                  <MenuItem
                    onClick={() => {
                      openWhatsApp(shift.phoneNumber);
                    }}
                    disabled={!shift.phoneNumber}
                  >
                    <ChatBubbleOutlineIcon sx={{ mr: "0.4rem" }} />
                    Chat
                  </MenuItem>
                  <MenuItem onClick={() => toast.info("Work in progress")}>
                    <AddIcon sx={{ mr: "0.4rem" }} />
                    Add task - wip
                  </MenuItem>
                  <MenuItem onClick={handleCopyShift}>
                    <QueueIcon sx={{ mr: "0.4rem" }} />
                    Copy
                  </MenuItem>
                  <MenuItem onClick={handleEdit}>
                    <EditIcon sx={{ mr: "0.4rem" }} />
                    Edit
                  </MenuItem>
                  <MenuItem onClick={() => toast.info("Work in progress")}>
                    <DashboardIcon sx={{ mr: "0.4rem" }} />
                    Get Report - wip
                  </MenuItem>
                  <MenuItem onClick={handleOpenDeleteModal}>
                    <DeleteOutlineIcon sx={{ mr: "0.4rem" }} />
                    Delete
                  </MenuItem>
                </Menu>
              </styled.TimeInfo>
            </styled.OnTimeInfo>
            <SubmitModal
              isOpen={isOpenDeleteModal}
              onClose={handleCloseDeleteModal}
              onSubmit={handleInternalDelete}
              title='Are you sure you want to delete this shift?'
              text='This will permanently remove the shift from the schedule.
              Any assignments linked to it will also be lost.'
            />
          </styled.Footer>
        </styled.ShiftCardContainer>
      )}
    </Draggable>
  );
};

export default ShiftCard;
