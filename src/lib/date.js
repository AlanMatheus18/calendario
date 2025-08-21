import { 
  format, 
  startOfMonth, 
  endOfMonth, 
  startOfWeek, 
  endOfWeek, 
  addDays, 
  isSameMonth, 
  isToday,
  addMonths,
  subMonths
} from 'date-fns';
import { ptBR } from 'date-fns/locale';

export function getMonthMatrix(year, month, startOnMonday = true) {
  const date = new Date(year, month, 1);
  const monthStart = startOfMonth(date);
  const monthEnd = endOfMonth(date);
  
  // Configurar início da semana (segunda-feira = 1, domingo = 0)
  const weekStartsOn = startOnMonday ? 1 : 0;
  
  const startDate = startOfWeek(monthStart, { weekStartsOn });
  const endDate = endOfWeek(monthEnd, { weekStartsOn });
  
  const matrix = [];
  let currentDate = startDate;
  
  while (currentDate <= endDate) {
    const week = [];
    
    for (let i = 0; i < 7; i++) {
      week.push({
        date: new Date(currentDate),
        inCurrentMonth: isSameMonth(currentDate, date),
        isToday: isToday(currentDate),
        iso: format(currentDate, 'yyyy-MM-dd')
      });
      currentDate = addDays(currentDate, 1);
    }
    
    matrix.push(week);
  }
  
  return matrix;
}

export function formatMonthYear(year, month) {
  const date = new Date(year, month, 1);
  return format(date, 'MMMM yyyy', { locale: ptBR });
}

export function formatMonthYearCapitalized(year, month) {
  const formatted = formatMonthYear(year, month);
  return formatted.charAt(0).toUpperCase() + formatted.slice(1);
}

export function getNextMonth(year, month) {
  const date = addMonths(new Date(year, month, 1), 1);
  return {
    year: date.getFullYear(),
    month: date.getMonth()
  };
}

export function getPreviousMonth(year, month) {
  const date = subMonths(new Date(year, month, 1), 1);
  return {
    year: date.getFullYear(),
    month: date.getMonth()
  };
}

export function getCurrentMonthYear() {
  const now = new Date();
  return {
    year: now.getFullYear(),
    month: now.getMonth()
  };
}

export const WEEKDAY_NAMES = ['Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb', 'Dom'];