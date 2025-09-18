import * as React from "react";
import { DragDropContext } from "react-beautiful-dnd";
import { format, parseISO, differenceInMinutes, addDays } from "date-fns";
import LocationRow from "./LocationRow/LocationRow";
import * as styled from "./ShiftSchedulerStyles";
import {
  type AssignedShift,
  type ScheduleData,
  type DayInfo,
  type LocationShift,
  type DropResult,
  type ClockInOutData,
  type InOutRegister,
} from "@/types/shift";
import api from "@/services/api/admin";
import getCurrentWeekFormatted from "@/utils/generateWeek";
import { timeStringToDate } from "@/utils/timeStringToDate";
import { toast } from "react-toastify";
import { useScheduleStore } from "@/services/store/zustand/scheduleStore";

type ShiftSchedulerProps = {
  locations: LocationShift[];
  currentDate: Date;
  onOpenShiftModal: (locationId: string, date: string, day: string) => void;
  onDelete: (assignmentId: string) => void;
  onEditShift: (shift: AssignedShift) => void;
  onCreateShift: (shiftData: any) => Promise<void>;
  companyId: string;
};

const ShiftScheduler: React.FC<ShiftSchedulerProps> = React.memo(
  ({
    locations,
    currentDate,
    onOpenShiftModal,
    onDelete,
    onEditShift,
    onCreateShift,
    companyId,
  }) => {
    const { setInitialScheduleFromLocations, moveShift, scheduleData } =
      useScheduleStore();
    //const [schedule, setSchedule] = React.useState<ScheduleData>({});
    const [weekDays, setWeekDays] = React.useState<DayInfo[]>([]);

    const mappedLocations = React.useMemo(() => {
      return locations.map((location) => ({
        id: location._id,
        name: location.name,
      }));
    }, [locations]);

    // Memoized map to quickly look up clock-in/out data by employee ID and date
    const employeeClockDataMap = React.useMemo(() => {
      const clockData: Record<
        string,
        Record<string, { clockIn?: ClockInOutData; clockOut?: ClockInOutData }>
      > = {}; // employeeId (string) -> date (yyyy-MM-dd) -> clockData

      for (const location of locations) {
        if (location.shifts && location.shifts.length > 0) {
          for (const shift of location.shifts) {
            if (
              shift.employeeId?._id &&
              shift.inoutRegister &&
              shift.inoutRegister.length > 0
            ) {
              const employeeIdString = shift.employeeId._id;
              const inOutRegister = shift.inoutRegister[0];
              const formattedDate: string = format(
                parseISO(shift.date),
                "yyyy-MM-dd"
              );

              clockData[employeeIdString] ||= {};

              clockData[employeeIdString][formattedDate] = {
                clockIn: inOutRegister.clock_in,
                clockOut: inOutRegister.clock_out,
              };
            }
          }
        }
      }

      return clockData;
    }, [locations]); // Recreate when the initial locations prop changes

    const weeklyHoursAccumulated = React.useMemo(() => {
      const totals: Record<string, number> = {}; // employeeId -> totalMinutes

      for (const locationId in scheduleData) {
        if (Object.hasOwn(scheduleData, locationId)) {
          const datesSchedule = scheduleData[locationId];
          for (const date in datesSchedule) {
            if (Object.hasOwn(datesSchedule, date)) {
              const shiftsForDay = datesSchedule[date];
              for (const shift of shiftsForDay) {
                if (shift.employeeId) {
                  try {
                    const startTime = timeStringToDate(shift.startTime);
                    const endTime = timeStringToDate(shift.endTime);
                    const duration = differenceInMinutes(endTime, startTime);
                    totals[shift.employeeId] =
                      (totals[shift.employeeId] || 0) + duration;
                  } catch {
                    /* Handle potential date parsing errors silently */
                  }
                }
              }
            }
          }
        }
      }

      return totals;
    }, [scheduleData]);

    React.useEffect(() => {
      setWeekDays(getCurrentWeekFormatted(currentDate));
    }, [currentDate]);

    React.useEffect(() => {
      if (locations.length > 0 && Object.keys(scheduleData).length === 0) {
        setInitialScheduleFromLocations(locations);
      }
    }, [locations]);

    const onDragEnd = async (result: DropResult) => {
      const { source, destination, draggableId } = result;

      if (
        !destination ||
        (destination.droppableId === source.droppableId &&
          destination.index === source.index)
      ) {
        return;
      }

      const [destLocationId, destDate] = destination.droppableId.split("@");
      const today = new Date();
      today.setHours(0, 0, 0, 0);

      const destinationDate = new Date(destDate);

      if (destinationDate < today) {
        toast.error("Cannot move shift to past date");
        return;
      }

      const [sourceLocationId, sourceDate] = source.droppableId.split("@");

      moveShift({
        draggableId,
        sourceLocationId,
        sourceDate,
        destLocationId,
        destDate,
        destinationIndex: destination.index,
        employeeClockDataMap,
      });

      try {
        const parsedDestDate = parseISO(destDate);
        const formattedDestDateForApi = format(parsedDestDate, "yyyy-MM-dd");
        const dayOfWeek = format(parsedDestDate, "EEE").toUpperCase();

        await api.shift.put.update({
          id: draggableId,
          locationId: destLocationId,
          date: formattedDestDateForApi,
          dayOfWeek,
        });

        // console.log(
        //   `Shift ${draggableId} updated successfully on the backend.`
        // );
      } catch (error) {
        console.error("Failed to update shift on the backend:", error);
        toast.error("Failed to update shift on server");
      }
    };

    return (
      <DragDropContext onDragEnd={onDragEnd}>
        <styled.SchedulerContainer>
          <styled.ScheduleWrapper>
            <styled.HeaderRow>
              <styled.HeaderCell>Place</styled.HeaderCell>
              {weekDays.map((day) => (
                <styled.DayHeaderCell key={day.formattedDate}>
                  <div>{day.day}</div>
                  <div>{day.date}</div>
                </styled.DayHeaderCell>
              ))}
            </styled.HeaderRow>
            {mappedLocations.map((location) => (
              <LocationRow
                key={location.id}
                location={location}
                days={weekDays}
                shifts={scheduleData[location.id] || {}}
                weeklyHoursAccumulated={weeklyHoursAccumulated}
                onOpenShiftModal={onOpenShiftModal}
                onDelete={onDelete}
                onEdit={onEditShift}
                onCreateShift={onCreateShift}
                companyId={companyId}
              />
            ))}
          </styled.ScheduleWrapper>
        </styled.SchedulerContainer>
      </DragDropContext>
    );
  }
);

export default ShiftScheduler;
