function matchCron(cron, date) {
    const [minute, hour, dayOfMonth, month, dayOfWeek] = cron.split(' ');
    const dateMinute = date.getMinutes();
    const dateHour = date.getHours();
    const dateDayOfMonth = date.getDate();
    const dateMonth = date.getMonth() + 1; 
    const dateDayOfWeek = date.getDay(); 
    const cronDayOfWeek = (dateDayOfWeek === 0) ? 7 : dateDayOfWeek;
    const isMinuteMatch = (minute === '*' || parseInt(minute) === dateMinute);
    const isHourMatch = (hour === '*' || parseInt(hour) === dateHour);
    const isDayOfMonthMatch = (dayOfMonth === '*' || parseInt(dayOfMonth) === dateDayOfMonth);
    const isMonthMatch = (month === '*' || parseInt(month) === dateMonth);
    const isDayOfWeekMatch = (dayOfWeek === '*' || parseInt(dayOfWeek) === cronDayOfWeek);
    return isMinuteMatch && isHourMatch && isDayOfMonthMatch && isMonthMatch && isDayOfWeekMatch;
  }