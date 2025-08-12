import { format, isValid, parseISO, isAfter, isBefore, startOfDay, endOfDay } from 'date-fns';

export const formatDate = (date: Date | string, formatStr: string = 'yyyy-MM-dd'): string => {
  const dateObj = typeof date === 'string' ? parseISO(date) : date;
  return isValid(dateObj) ? format(dateObj, formatStr) : '';
};

export const formatDisplayDate = (date: Date | string): string => {
  return formatDate(date, 'MMMM d, yyyy');
};

export const formatTime = (time: string): string => {
  try {
    const date = parseISO(time);
    return format(date, 'HH:mm');
  } catch {
    return time;
  }
};

export const isValidDateString = (dateString: string): boolean => {
  const date = parseISO(dateString);
  return isValid(date);
};

export const getTodayString = (): string => {
  return format(new Date(), 'yyyy-MM-dd');
};

export const isDateInRange = (date: string, maxDaysFromNow: number = 30): boolean => {
  const targetDate = parseISO(date);
  const today = startOfDay(new Date());
  const maxDate = endOfDay(new Date(Date.now() + maxDaysFromNow * 24 * 60 * 60 * 1000));
  
  return isValid(targetDate) && 
         !isBefore(targetDate, today) && 
         !isAfter(targetDate, maxDate);
};