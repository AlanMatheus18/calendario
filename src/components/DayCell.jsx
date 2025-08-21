import React from 'react';
import { Plus } from 'lucide-react';
import { cn } from '../lib/utils';
import CardItem from './CardItem';

function DayCell({ 
  day, 
  cards = [], 
  onAddCard, 
  onEditCard, 
  onDeleteCard,
  searchTerm 
}) {
  // Filtrar cards baseado no termo de busca
  const filteredCards = cards.filter(card => {
    if (!searchTerm) return true;
    
    const term = searchTerm.toLowerCase();
    const titleMatch = card.title.toLowerCase().includes(term);
    const descriptionMatch = card.description?.toLowerCase().includes(term) || false;
    const tagsMatch = card.tags?.some(tag => tag.toLowerCase().includes(term)) || false;
    
    return titleMatch || descriptionMatch || tagsMatch;
  });
  
  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      onAddCard(day.iso);
    }
  };
  
  return (
    <div 
      className={cn(
        "min-h-[120px] md:min-h-[140px] border border-gray-200 dark:border-gray-700 p-2 relative group",
        "hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors cursor-pointer focus:outline-none focus:ring-2 focus:ring-blue-500",
        day.inCurrentMonth 
          ? "bg-white dark:bg-gray-900" 
          : "bg-gray-50 dark:bg-gray-800 text-gray-400 dark:text-gray-500",
        day.isToday && "ring-2 ring-blue-500 ring-inset"
      )}
      onClick={() => onAddCard(day.iso)}
      tabIndex={0}
      onKeyDown={handleKeyDown}
      role="button"
      aria-label={`Dia ${day.date.getDate()}, ${filteredCards.length} cards`}
    >
      {/* Número do dia */}
      <div className={cn(
        "text-sm font-medium mb-2",
        day.inCurrentMonth 
          ? "text-gray-900 dark:text-white" 
          : "text-gray-400 dark:text-gray-500",
        day.isToday && "text-blue-600 dark:text-blue-400 font-bold"
      )}>
        {day.date.getDate()}
      </div>
      
      {/* Botão adicionar */}
      <button
        onClick={(e) => {
          e.stopPropagation();
          onAddCard(day.iso);
        }}
        className="absolute top-2 right-2 p-1 rounded-full bg-blue-600 text-white opacity-0 group-hover:opacity-100 transition-opacity hover:bg-blue-700 z-10"
        title="Adicionar card"
        aria-label="Adicionar novo card"
      >
        <Plus className="w-3 h-3" />
      </button>
      
      {/* Lista de cards */}
      <div className="space-y-1 max-h-[calc(100%-2rem)] overflow-y-auto">
        {filteredCards.map(card => (
          <div
            key={card.id}
            onClick={(e) => e.stopPropagation()}
          >
            <CardItem 
              card={card}
              onEdit={onEditCard}
              onDelete={onDeleteCard}
            />
          </div>
        ))}
      </div>
      
      {/* Indicador de cards ocultos pela busca */}
      {searchTerm && filteredCards.length < cards.length && (
        <div className="text-xs text-gray-500 dark:text-gray-400 mt-1">
          {cards.length - filteredCards.length} oculto(s)
        </div>
      )}
    </div>
  );
}

export default DayCell;