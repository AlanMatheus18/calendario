import React from 'react';
import { getMonthMatrix, WEEKDAY_NAMES } from '../lib/date';
import DayCell from './DayCell';

function CalendarGrid({ 
  year, 
  month, 
  store, 
  onAddCard, 
  onEditCard, 
  onDeleteCard,
  searchTerm 
}) {
  const matrix = getMonthMatrix(year, month, true);
  
  return (
    <div className="bg-white dark:bg-gray-900 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 overflow-hidden">
      {/* Cabeçalho dos dias da semana */}
      <div className="grid grid-cols-7 bg-gray-50 dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700">
        {WEEKDAY_NAMES.map(day => (
          <div 
            key={day}
            className="py-3 px-2 text-center text-sm font-medium text-gray-700 dark:text-gray-300"
          >
            {day}
          </div>
        ))}
      </div>
      
      {/* Grelha do calendário */}
      <div className="grid grid-cols-7">
        {matrix.flat().map((day, index) => (
          <DayCell
            key={`${day.iso}-${index}`}
            day={day}
            cards={store[day.iso] || []}
            onAddCard={onAddCard}
            onEditCard={onEditCard}
            onDeleteCard={onDeleteCard}
            searchTerm={searchTerm}
          />
        ))}
      </div>
    </div>
  );
}

export default CalendarGrid;