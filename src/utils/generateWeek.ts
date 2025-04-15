interface DayInfo {
  day: string;
  date: string; // Format: DD/MM/YYYY
  formattedDate: string; // Format: YYYY-MM-DD
}

function getCurrentWeekFormatted(): DayInfo[] {
  const today = new Date();
  const dayOfWeek = today.getDay(); // 0 for Sunday, 1 for Monday, ..., 6 for Saturday
  // Adjust to ensure the week starts on Monday
  const difference = today.getDate() - dayOfWeek + (dayOfWeek === 0 ? -6 : 1);

  const startOfWeek = new Date(today.setDate(difference));
  const currentWeek: DayInfo[] = [];
  const dayNames = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];

  for (let i = 0; i < 7; i++) {
    const currentDate = new Date(startOfWeek);
    currentDate.setDate(startOfWeek.getDate() + i);

    const day = dayNames[currentDate.getDay()];
    const dayOfMonth = currentDate.getDate();
    const month = currentDate.getMonth() + 1; // Months in JavaScript are 0-indexed
    const year = currentDate.getFullYear();

    // Format for display (DD/MM/YYYY)
    const displayDate = `${dayOfMonth < 10 ? '0' + dayOfMonth : dayOfMonth}/${month < 10 ? '0' + month : month}/${year}`;
    // Format for internal use/keys (YYYY-MM-DD)
    const keyDate = `${year}-${month < 10 ? '0' + month : month}-${dayOfMonth < 10 ? '0' + dayOfMonth : dayOfMonth}`;

    currentWeek.push({ day: day, date: displayDate, formattedDate: keyDate });
  }

   // Ensure the week array starts on Monday in the sequence
   const mondayIndex = currentWeek.findIndex(dayInfo => dayInfo.day === 'Monday');
   if (mondayIndex > 0) { // Only rearrange if Monday isn't already first
     const firstPart = currentWeek.slice(mondayIndex);
     const secondPart = currentWeek.slice(0, mondayIndex);
     return [...firstPart, ...secondPart];
   }


  return currentWeek; // Return the week starting from calculated start (usually Monday)
}

// Example Usage (optional, keep if needed for other parts of the app)
// const week = getCurrentWeekFormatted();
// console.log(week);

export default getCurrentWeekFormatted; // Export the function for use in components
// Note: Modified the original file to export the function and add a YYYY-MM-DD formatted date
// Removed the direct console.log from the file scope.