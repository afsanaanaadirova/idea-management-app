/**
 * Converts date from dd.MM.yyyy format to backend DateTime format
 * @param dateString - Date string in dd.MM.yyyy format
 * @returns Formatted date string: YYYY-MM-DD HH:MM:SS.microseconds +00:00
 */
export const formatDateForBackend = (dateString: string): string => {
  const [day, month, year] = dateString.split('.');
  
  if (!day || !month || !year) {
    throw new Error('Invalid date format. Expected dd.MM.yyyy');
  }
  
  const date = new Date(Number(year), Number(month) - 1, Number(day));
  
  // Format: YYYY-MM-DD HH:MM:SS.microseconds +00:00
  const yyyy = date.getFullYear();
  const mm = String(date.getMonth() + 1).padStart(2, '0');
  const dd = String(date.getDate()).padStart(2, '0');
  const hh = String(date.getHours()).padStart(2, '0');
  const min = String(date.getMinutes()).padStart(2, '0');
  const ss = String(date.getSeconds()).padStart(2, '0');
  const ms = String(date.getMilliseconds()).padStart(3, '0');
  
  return `${yyyy}-${mm}-${dd} ${hh}:${min}:${ss}.${ms}000 +00:00`;
};