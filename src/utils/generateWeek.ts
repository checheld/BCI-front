type DayInfo = {
  day: string;
  date: string;
  formattedDate: string;
};

function getCurrentWeekFormatted(baseDate: Date = new Date()): DayInfo[] {
  const dayOfWeek = baseDate.getDay();
  const difference = baseDate.getDate() - dayOfWeek + (dayOfWeek === 0 ? -6 : 1);

  const startOfWeek = new Date(baseDate);
  startOfWeek.setDate(difference);

  const currentWeek: DayInfo[] = [];
  const dayNames = ['SUN', 'MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT'];

  for (let i = 0; i < 7; i++) {
    const currentDate = new Date(startOfWeek);
    currentDate.setDate(startOfWeek.getDate() + i);

    const day = dayNames[currentDate.getDay()];
    const dayOfMonth = currentDate.getDate();
    const month = currentDate.getMonth() + 1;
    const year = currentDate.getFullYear();

    const displayDate = `${dayOfMonth < 10 ? '0' + dayOfMonth : dayOfMonth}`;
    const keyDate = `${year}-${month < 10 ? '0' + month : month}-${dayOfMonth < 10 ? '0' + dayOfMonth : dayOfMonth}`;
    currentWeek.push({ day, date: displayDate, formattedDate: keyDate });
  }

  const mondayIndex = currentWeek.findIndex(dayInfo => dayInfo.day === 'MON');
  if (mondayIndex > 0) {
    const firstPart = currentWeek.slice(mondayIndex);
    const secondPart = currentWeek.slice(0, mondayIndex);
    return [...firstPart, ...secondPart];
  }

  return currentWeek;
}

export default getCurrentWeekFormatted;
