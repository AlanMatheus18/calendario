import React, { useState, useEffect, useCallback } from 'react';
import { getCurrentMonthYear } from './lib/date';
import { 
  loadStore, 
  saveStore, 
  upsertCard, 
  deleteCard, 
  loadTheme, 
  saveTheme,
  exportData,
  importData
} from './lib/storage';
import { generateId } from './lib/utils';

import Header from './components/Header';
import CalendarGrid from './components/CalendarGrid';
import CardModal from './components/CardModal';
import ToastContainer from './components/Toast';

// Dados de exemplo para primeira execução
const SEED_DATA = {
  '2025-01-15': [
    {
      id: generateId(),
      dateISO: '2025-01-15',
      title: 'Reunião de equipe',
      description: 'Discussão sobre o progresso do projeto',
      time: '14:00',
      color: 'blue',
      tags: ['trabalho', 'reunião'],
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    }
  ],
  '2025-01-20': [
    {
      id: generateId(),
      dateISO: '2025-01-20',
      title: 'Consulta médica',
      description: 'Exame de rotina',
      time: '10:30',
      color: 'green',
      tags: ['saúde', 'pessoal'],
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    }
  ],
  '2025-01-25': [
    {
      id: generateId(),
      dateISO: '2025-01-25',
      title: 'Aniversário da Maria',
      description: 'Festa às 19h no restaurante',
      color: 'purple',
      tags: ['aniversário', 'festa'],
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    }
  ]
};

function App() {
  const { year: currentYear, month: currentMonth } = getCurrentMonthYear();
  
  // Estados principais
  const [year, setYear] = useState(currentYear);
  const [month, setMonth] = useState(currentMonth);
  const [store, setStore] = useState({});
  const [searchTerm, setSearchTerm] = useState('');
  const [isDarkMode, setIsDarkMode] = useState(false);
  
  // Estados do modal
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingCard, setEditingCard] = useState(null);
  const [modalDateISO, setModalDateISO] = useState('');
  
  // Estados de toast/notificação
  const [toasts, setToasts] = useState([]);
  
  // Carregar dados iniciais
  useEffect(() => {
    const savedStore = loadStore();
    const savedTheme = loadTheme();
    
    // Se não há dados salvos, usar dados de exemplo
    if (Object.keys(savedStore).length === 0) {
      setStore(SEED_DATA);
      saveStore(SEED_DATA);
    } else {
      setStore(savedStore);
    }
    
    setIsDarkMode(savedTheme === 'dark');
    
    // Aplicar tema ao documento
    if (savedTheme === 'dark') {
      document.documentElement.classList.add('dark');
    }
  }, []);
  
  // Funções de toast
  const showToast = useCallback((type, message, duration = 4000) => {
    const toast = {
      id: generateId(),
      type,
      message,
      duration
    };
    
    setToasts(prev => [...prev, toast]);
  }, []);
  
  const removeToast = useCallback((id) => {
    setToasts(prev => prev.filter(t => t.id !== id));
  }, []);
  
  // Handlers do calendário
  const handleMonthChange = useCallback((newYear, newMonth) => {
    setYear(newYear);
    setMonth(newMonth);
  }, []);
  
  // Handlers do modal
  const handleAddCard = useCallback((dateISO) => {
    setEditingCard(null);
    setModalDateISO(dateISO);
    setIsModalOpen(true);
  }, []);
  
  const handleEditCard = useCallback((card) => {
    setEditingCard(card);
    setModalDateISO(card.dateISO);
    setIsModalOpen(true);
  }, []);
  
  const handleSaveCard = useCallback((cardData) => {
    try {
      const newStore = upsertCard(store, cardData);
      setStore(newStore);
      saveStore(newStore);
      
      const isEditing = editingCard?.id === cardData.id;
      showToast('success', isEditing ? 'Card atualizado com sucesso!' : 'Card criado com sucesso!');
    } catch (error) {
      showToast('error', 'Erro ao salvar card');
    }
  }, [store, editingCard, showToast]);
  
  const handleDeleteCard = useCallback((cardId) => {
    // Encontrar o card e sua data
    let cardDateISO = null;
    let cardTitle = '';
    
    for (const [dateISO, cards] of Object.entries(store)) {
      const card = cards.find(c => c.id === cardId);
      if (card) {
        cardDateISO = dateISO;
        cardTitle = card.title;
        break;
      }
    }
    
    if (!cardDateISO) {
      showToast('error', 'Card não encontrado');
      return;
    }
    
    if (window.confirm(`Tem certeza que deseja excluir o card "${cardTitle}"?`)) {
      try {
        const newStore = deleteCard(store, cardDateISO, cardId);
        setStore(newStore);
        saveStore(newStore);
        showToast('success', 'Card excluído com sucesso!');
      } catch (error) {
        showToast('error', 'Erro ao excluir card');
      }
    }
  }, [store, showToast]);
  
  // Handler do tema
  const handleThemeToggle = useCallback(() => {
    const newTheme = isDarkMode ? 'light' : 'dark';
    setIsDarkMode(!isDarkMode);
    saveTheme(newTheme);
    
    if (newTheme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDarkMode]);
  
  // Handlers de exportar/importar
  const handleExport = useCallback(() => {
    try {
      exportData(store);
      showToast('success', 'Dados exportados com sucesso!');
    } catch (error) {
      showToast('error', 'Erro ao exportar dados');
    }
  }, [store, showToast]);
  
  const handleImport = useCallback((file) => {
    importData(
      file,
      store,
      (mergedStore) => {
        setStore(mergedStore);
        saveStore(mergedStore);
        showToast('success', 'Dados importados com sucesso!');
      },
      (error) => {
        showToast('error', `Erro ao importar: ${error}`);
      }
    );
  }, [store, showToast]);
  
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors">
      <Header
        currentYear={year}
        currentMonth={month}
        onMonthChange={handleMonthChange}
        searchTerm={searchTerm}
        onSearchChange={setSearchTerm}
        isDarkMode={isDarkMode}
        onThemeToggle={handleThemeToggle}
        onExport={handleExport}
        onImport={handleImport}
        store={store}
      />
      
      <main className="max-w-6xl mx-auto px-4 py-6">
        <CalendarGrid
          year={year}
          month={month}
          store={store}
          onAddCard={handleAddCard}
          onEditCard={handleEditCard}
          onDeleteCard={handleDeleteCard}
          searchTerm={searchTerm}
        />
      </main>
      
      <CardModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSave={handleSaveCard}
        card={editingCard}
        dateISO={modalDateISO}
      />
      
      <ToastContainer
        toasts={toasts}
        onRemoveToast={removeToast}
      />
    </div>
  );
}

export default App;