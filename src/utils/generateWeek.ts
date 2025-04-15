function getCurrentWeek(): { day: string; date: string }[] {
    const today = new Date();
    const dayOfWeek = today.getDay(); // 0 for Sunday, 1 for Monday, ..., 6 for Saturday
    const difference = today.getDate() - dayOfWeek + (dayOfWeek === 0 ? -6 : 1); // Adjust to start on Monday
  
    const startOfWeek = new Date(today.setDate(difference));
    const currentWeek: { day: string; date: string }[] = [];
    const dayNames = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
  
    for (let i = 0; i < 7; i++) {
      const currentDate = new Date(startOfWeek);
      currentDate.setDate(startOfWeek.getDate() + i);
  
      const day = dayNames[currentDate.getDay()];
      const dayOfMonth = currentDate.getDate();
      const month = currentDate.getMonth() + 1; // Months in JavaScript are 0-indexed
      const year = currentDate.getFullYear();
  
      const formattedDate = `${dayOfMonth < 10 ? '0' + dayOfMonth : dayOfMonth}/${month < 10 ? '0' + month : month}/${year}`;
  
      currentWeek.push({ day: day, date: formattedDate });
    }
  
    // Adjust the order so the week starts on Monday
    const mondayIndex = currentWeek.findIndex(dayInfo => dayInfo.day === 'Monday');
    if (mondayIndex !== -1) {
      const firstPart = currentWeek.slice(mondayIndex);
      const secondPart = currentWeek.slice(0, mondayIndex);
      return [...firstPart, ...secondPart];
    }
  
    return currentWeek;
  }
  
  const week = getCurrentWeek();
  console.log(week);