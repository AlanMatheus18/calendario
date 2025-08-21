import React, { useState, useEffect, useRef } from 'react';
import { X, Clock, Tag, Palette } from 'lucide-react';
import { generateId } from '../lib/utils';

const COLORS = [
  { name: 'blue', label: 'Azul', class: 'bg-blue-500' },
  { name: 'green', label: 'Verde', class: 'bg-green-500' },
  { name: 'yellow', label: 'Amarelo', class: 'bg-yellow-500' },
  { name: 'red', label: 'Vermelho', class: 'bg-red-500' },
  { name: 'purple', label: 'Roxo', class: 'bg-purple-500' }
];

function CardModal({ isOpen, onClose, onSave, card, dateISO }) {
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    time: '',
    color: 'blue',
    tags: []
  });
  
  const [errors, setErrors] = useState({});
  const [tagsInput, setTagsInput] = useState('');
  
  const modalRef = useRef(null);
  const titleInputRef = useRef(null);
  
  // Reset form when modal opens/closes or card changes
  useEffect(() => {
    if (isOpen) {
      if (card) {
        setFormData({
          title: card.title || '',
          description: card.description || '',
          time: card.time || '',
          color: card.color || 'blue',
          tags: card.tags || []
        });
        setTagsInput((card.tags || []).join(', '));
      } else {
        setFormData({
          title: '',
          description: '',
          time: '',
          color: 'blue',
          tags: []
        });
        setTagsInput('');
      }
      setErrors({});
      
      // Focus no título quando modal abre
      setTimeout(() => {
        titleInputRef.current?.focus();
      }, 100);
    }
  }, [isOpen, card]);
  
  // Trap focus no modal
  useEffect(() => {
    if (!isOpen) return;
    
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        onClose();
        return;
      }
      
      if (e.key === 'Tab') {
        const focusableElements = modalRef.current?.querySelectorAll(
          'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
        );
        
        if (!focusableElements?.length) return;
        
        const firstElement = focusableElements[0];
        const lastElement = focusableElements[focusableElements.length - 1];
        
        if (e.shiftKey) {
          if (document.activeElement === firstElement) {
            lastElement.focus();
            e.preventDefault();
          }
        } else {
          if (document.activeElement === lastElement) {
            firstElement.focus();
            e.preventDefault();
          }
        }
      }
    };
    
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);
  
  const handleSubmit = (e) => {
    e.preventDefault();
    
    const newErrors = {};
    
    if (!formData.title.trim()) {
      newErrors.title = 'Título é obrigatório';
    }
    
    if (formData.time && !/^([01]?[0-9]|2[0-3]):[0-5][0-9]$/.test(formData.time)) {
      newErrors.time = 'Formato de hora inválido (HH:mm)';
    }
    
    setErrors(newErrors);
    
    if (Object.keys(newErrors).length === 0) {
      const now = new Date().toISOString();
      const cardData = {
        id: card?.id || generateId(),
        dateISO,
        title: formData.title.trim(),
        description: formData.description.trim() || undefined,
        time: formData.time || undefined,
        color: formData.color,
        tags: formData.tags.length > 0 ? formData.tags : undefined,
        createdAt: card?.createdAt || now,
        updatedAt: now
      };
      
      onSave(cardData);
      onClose();
    }
  };
  
  const handleTagsChange = (value) => {
    setTagsInput(value);
    const tags = value
      .split(',')
      .map(tag => tag.trim())
      .filter(tag => tag.length > 0);
    
    setFormData(prev => ({ ...prev, tags }));
  };
  
  const handleBackdropClick = (e) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };
  
  if (!isOpen) return null;
  
  return (
    <div 
      className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50"
      onClick={handleBackdropClick}
    >
      <div 
        ref={modalRef}
        className="bg-white dark:bg-gray-800 rounded-lg shadow-xl max-w-md w-full max-h-[90vh] overflow-y-auto"
        role="dialog"
        aria-labelledby="modal-title"
        aria-modal="true"
      >
        <div className="p-6">
          {/* Cabeçalho */}
          <div className="flex items-center justify-between mb-6">
            <h2 id="modal-title" className="text-xl font-semibold text-gray-900 dark:text-white">
              {card ? 'Editar Card' : 'Novo Card'}
            </h2>
            <button
              onClick={onClose}
              className="p-1 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors"
              aria-label="Fechar modal"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
          
          {/* Formulário */}
          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Título */}
            <div>
              <label htmlFor="title" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                Título *
              </label>
              <input
                ref={titleInputRef}
                type="text"
                id="title"
                value={formData.title}
                onChange={(e) => setFormData(prev => ({ ...prev, title: e.target.value }))}
                className={`w-full px-3 py-2 border rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
                  errors.title ? 'border-red-500' : 'border-gray-300 dark:border-gray-600'
                }`}
                placeholder="Digite o título do card"
              />
              {errors.title && (
                <p className="text-red-500 text-sm mt-1">{errors.title}</p>
              )}
            </div>
            
            {/* Descrição */}
            <div>
              <label htmlFor="description" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                Descrição
              </label>
              <textarea
                id="description"
                value={formData.description}
                onChange={(e) => setFormData(prev => ({ ...prev, description: e.target.value }))}
                rows={3}
                className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
                placeholder="Adicione uma descrição (opcional)"
              />
            </div>
            
            {/* Hora */}
            <div>
              <label htmlFor="time" className="flex items-center gap-2 text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                <Clock className="w-4 h-4" />
                Hora
              </label>
              <input
                type="time"
                id="time"
                value={formData.time}
                onChange={(e) => setFormData(prev => ({ ...prev, time: e.target.value }))}
                className={`w-full px-3 py-2 border rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
                  errors.time ? 'border-red-500' : 'border-gray-300 dark:border-gray-600'
                }`}
              />
              {errors.time && (
                <p className="text-red-500 text-sm mt-1">{errors.time}</p>
              )}
            </div>
            
            {/* Cor */}
            <div>
              <label className="flex items-center gap-2 text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                <Palette className="w-4 h-4" />
                Cor
              </label>
              <div className="flex gap-2">
                {COLORS.map(color => (
                  <button
                    key={color.name}
                    type="button"
                    onClick={() => setFormData(prev => ({ ...prev, color: color.name }))}
                    className={`w-8 h-8 rounded-full ${color.class} border-2 hover:scale-110 transition-transform ${
                      formData.color === color.name 
                        ? 'border-gray-900 dark:border-white' 
                        : 'border-gray-300 dark:border-gray-600'
                    }`}
                    title={color.label}
                    aria-label={`Cor ${color.label}`}
                  />
                ))}
              </div>
            </div>
            
            {/* Tags */}
            <div>
              <label htmlFor="tags" className="flex items-center gap-2 text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                <Tag className="w-4 h-4" />
                Tags
              </label>
              <input
                type="text"
                id="tags"
                value={tagsInput}
                onChange={(e) => handleTagsChange(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="Separe as tags com vírgulas"
              />
              {formData.tags.length > 0 && (
                <div className="flex flex-wrap gap-1 mt-2">
                  {formData.tags.map((tag, index) => (
                    <span
                      key={index}
                      className="inline-block px-2 py-1 text-xs bg-gray-200 dark:bg-gray-600 text-gray-700 dark:text-gray-300 rounded"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              )}
            </div>
            
            {/* Ações */}
            <div className="flex justify-end gap-3 pt-4">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors"
              >
                Cancelar
              </button>
              <button
                type="submit"
                className="px-4 py-2 bg-blue-600 text-white hover:bg-blue-700 rounded-lg transition-colors focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
              >
                {card ? 'Salvar' : 'Criar'}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}

export default CardModal;