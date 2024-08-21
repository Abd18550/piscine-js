function sunnySunday(date) {
    // Define the reference date (01/01/0001) which is a Monday
    const referenceDate = new Date('0001-01-01');
    // Calculate the difference in milliseconds
    const diffInMilliseconds = date - referenceDate;
    // Convert milliseconds to days
    const millisecondsPerDay = 24 * 60 * 60 * 1000;
    const daysSinceReference = Math.floor(diffInMilliseconds / millisecondsPerDay);
    // Define the weekdays (Monday to Saturday)
    const weekdays = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
    // Calculate the day of the week in a 6-day format
    const weekdayIndex = (daysSinceReference % 6 + 6) % 6;
    // Return the corresponding weekday name
    return weekdays[weekdayIndex];
  }