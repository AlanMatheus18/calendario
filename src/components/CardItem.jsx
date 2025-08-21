import React from 'react';
import { Edit, Trash2, Clock } from 'lucide-react';

const COLOR_CLASSES = {
  green: 'border-l-green-500 bg-green-50 dark:bg-green-900/20',
  blue: 'border-l-blue-500 bg-blue-50 dark:bg-blue-900/20',
  yellow: 'border-l-yellow-500 bg-yellow-50 dark:bg-yellow-900/20',
  red: 'border-l-red-500 bg-red-50 dark:bg-red-900/20',
  purple: 'border-l-purple-500 bg-purple-50 dark:bg-purple-900/20'
};

function CardItem({ card, onEdit, onDelete }) {
  const colorClass = COLOR_CLASSES[card.color] || COLOR_CLASSES.blue;
  
  return (
    <div className={`${colorClass} border-l-4 p-3 rounded-r-lg mb-2 group hover:shadow-sm transition-shadow`}>
      {/* Cabeçalho do card */}
      <div className="flex items-start justify-between">
        <div className="flex-1 min-w-0">
          {/* Título e hora */}
          <div className="flex items-center gap-2 mb-1">
            {card.time && (
              <div className="flex items-center text-xs text-gray-600 dark:text-gray-300">
                <Clock className="w-3 h-3 mr-1" />
                {card.time}
              </div>
            )}
          </div>
          
          <h4 className="font-medium text-gray-900 dark:text-white text-sm leading-tight truncate">
            {card.title}
          </h4>
          
          {card.description && (
            <p className="text-xs text-gray-600 dark:text-gray-300 mt-1 line-clamp-2">
              {card.description}
            </p>
          )}
          
          {/* Tags */}
          {card.tags && card.tags.length > 0 && (
            <div className="flex flex-wrap gap-1 mt-2">
              {card.tags.slice(0, 3).map((tag, index) => (
                <span
                  key={index}
                  className="inline-block px-2 py-0.5 text-xs bg-gray-200 dark:bg-gray-600 text-gray-700 dark:text-gray-300 rounded"
                >
                  {tag}
                </span>
              ))}
              {card.tags.length > 3 && (
                <span className="text-xs text-gray-500 dark:text-gray-400">
                  +{card.tags.length - 3}
                </span>
              )}
            </div>
          )}
        </div>
        
        {/* Ações */}
        <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity ml-2">
          <button
            onClick={() => onEdit(card)}
            className="p-1 hover:bg-gray-200 dark:hover:bg-gray-600 rounded transition-colors"
            title="Editar card"
          >
            <Edit className="w-3 h-3 text-gray-600 dark:text-gray-300" />
          </button>
          <button
            onClick={() => onDelete(card.id)}
            className="p-1 hover:bg-red-100 dark:hover:bg-red-900/30 rounded transition-colors"
            title="Excluir card"
          >
            <Trash2 className="w-3 h-3 text-red-600 dark:text-red-400" />
          </button>
        </div>
      </div>
    </div>
  );
}

export default CardItem;