import React from "react";
import {
  Droppable,
  type DroppableProvided,
  type DroppableState,
} from "react-beautiful-dnd";
import { IconButton, Typography, Box } from "@mui/material";
import AddIcon from "@mui/icons-material/AddCircleOutlineOutlined";
import ContentPasteIcon from "@mui/icons-material/ContentPaste";
import AccessTimeIcon from "@mui/icons-material/AccessTime";
import { differenceInMinutes, isToday, parseISO, format } from "date-fns";
import { toast } from "react-toastify";
import moment from "moment";
import ShiftCard from "../ShiftCard/ShiftCard";
import * as styled from "./LocationRowStyles";
import { type Location, type AssignedShift, type DayInfo } from "@/types/shift";
import { timeStringToDate } from "@/utils/timeStringToDate";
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

type LocationRowProps = {
  location: Location;
  days: DayInfo[];
  shifts: Record<string, AssignedShift[]>;
  weeklyHoursAccumulated?: Record<string, number>;
  onOpenShiftModal: (locationId: string, date: string, day: string) => void;
  onDelete: (assignmentId: string) => void;
  onEdit: (shift: AssignedShift) => void;
  onCreateShift: (shiftData: any) => Promise<void>; // Add onSubmit prop
  companyId: string; // Add companyId prop
};

const TODAY = new Date().toDateString().split(" ")[2];

const LocationRow: React.FC<LocationRowProps> = React.memo(
  ({
    location,
    days,
    shifts,
    onOpenShiftModal,
    onDelete,
    onEdit,
    weeklyHoursAccumulated,
    onCreateShift,
    companyId,
  }) => {
    const totalMinutes = days.reduce((sum, day) => {
      const dayShifts = shifts[day.formattedDate] || [];
      const dayTotalMinutes = dayShifts.reduce((shiftSum, shift) => {
        try {
          const startTime = timeStringToDate(shift.startTime);
          const endTime = timeStringToDate(shift.endTime);
          return shiftSum + differenceInMinutes(endTime, startTime);
        } catch (error) {
          console.error("Error calculating time difference:", error, shift);
          return shiftSum;
        }
      }, 0);
      return sum + dayTotalMinutes;
    }, 0);

    const totalHours = Math.floor(totalMinutes / 60);
    const remainingMinutes = totalMinutes % 60;

    const handlePasteShift = async (locationId: string, date: string) => {
      try {
        const text = await navigator.clipboard.readText();
        const shiftData = JSON.parse(text) as ShiftForm;
        // Update locationId and date to match the target cell
        const shiftPayload = {
          ...shiftData,
          locationId,
          date,
          dayOfWeek: format(parseISO(date), "EEEE"),
          companyId,
        };
        await onCreateShift(shiftPayload);
        window.location.hash = "";
        requestAnimationFrame(() => {
          requestAnimationFrame(() => {
            window.location.hash = locationId;
            scrollToLocation(locationId);
          });
        });
      } catch (error) {
        console.error("Failed to paste shift:", error);
        toast.error("Failed to paste shift: Invalid data or clipboard error");
      }
    };

    return (
      <styled.LocationRowContainer>
        <styled.LocationNameColumn>
          <Box
            id={location.id}
            sx={{
              display: "flex",
              flexDirection: "column",
              alignItems: "flex-start",
            }}
          >
            <Typography variant='subtitle1' fontWeight='bold'>
              {location.name}
            </Typography>
            <styled.TimeInfo>
              <AccessTimeIcon sx={{ mr: "0.4rem", fontSize: "inherit" }} />
              <Typography variant='caption' sx={{ mt: "0.4rem" }}>
                {`${totalHours}h ${remainingMinutes}m`}
              </Typography>
            </styled.TimeInfo>
          </Box>
        </styled.LocationNameColumn>

        {days.map((day) => {
          const droppableId = `${location.id}@${day.formattedDate}`;
          const dayShifts = shifts[day.formattedDate] || [];
          const isTodayColumn = isToday(parseISO(day.formattedDate));

          return (
            <Droppable key={day.formattedDate} droppableId={droppableId}>
              {(provided: DroppableProvided, snapshot: DroppableState) => (
                <styled.DayColumnContainer
                  ref={provided.innerRef as React.RefObject<HTMLDivElement>}
                  {...provided.droppableProps}
                  isDraggingOver={snapshot.isDraggingOver as boolean}
                  isEmpty={dayShifts.length === 0 && !snapshot.isDraggingOver}
                  isToday={isTodayColumn}
                >
                  {dayShifts.map((shift, index) => {
                    shift.locationId = location.id;
                    return (
                      <ShiftCard
                        key={shift.assignmentId}
                        shift={shift}
                        index={index}
                        weeklyHoursAccumulated={weeklyHoursAccumulated}
                        onDelete={onDelete}
                        onEdit={onEdit}
                      />
                    );
                  })}
                  {provided.placeholder}
                  {!snapshot.isDraggingOver && (
                    <Box
                      sx={{
                        display: "flex",
                        gap: 1,
                        mt: dayShifts.length > 0 ? 1 : 0,
                      }}
                    >
                      {day.date >= TODAY && (
                        <>
                          <IconButton
                            onClick={() => {
                              onOpenShiftModal(
                                location.id,
                                day.formattedDate,
                                day.day
                              );
                            }}
                            aria-label='add new shift'
                          >
                            <AddIcon fontSize='large' />
                          </IconButton>

                          <IconButton
                            onClick={() => {
                              handlePasteShift(location.id, day.formattedDate);
                            }}
                            aria-label='paste shift'
                          >
                            <ContentPasteIcon fontSize='large' />
                          </IconButton>
                        </>
                      )}
                    </Box>
                  )}
                </styled.DayColumnContainer>
              )}
            </Droppable>
          );
        })}
      </styled.LocationRowContainer>
    );
  }
);

export default LocationRow;
