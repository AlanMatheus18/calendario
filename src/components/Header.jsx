import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, Search, Upload, Download, Sun, Moon, Calendar } from 'lucide-react';
import { formatMonthYearCapitalized, getNextMonth, getPreviousMonth, getCurrentMonthYear } from '../lib/date';
import { exportData } from '../lib/storage';

const MONTHS = [
  'Janeiro', 'Fevereiro', 'Março', 'Abril', 'Maio', 'Junho',
  'Julho', 'Agosto', 'Setembro', 'Outubro', 'Novembro', 'Dezembro'
];

function Header({ 
  currentYear, 
  currentMonth, 
  onMonthChange, 
  searchTerm, 
  onSearchChange, 
  isDarkMode, 
  onThemeToggle,
  onExport,
  onImport,
  store
}) {
  const [showSelectors, setShowSelectors] = useState(false);
  
  const handlePrevious = () => {
    const { year, month } = getPreviousMonth(currentYear, currentMonth);
    onMonthChange(year, month);
  };
  
  const handleNext = () => {
    const { year, month } = getNextMonth(currentYear, currentMonth);
    onMonthChange(year, month);
  };
  
  const handleToday = () => {
    const { year, month } = getCurrentMonthYear();
    onMonthChange(year, month);
  };
  
  const handleMonthSelect = (month) => {
    onMonthChange(currentYear, month);
    setShowSelectors(false);
  };
  
  const handleYearSelect = (year) => {
    onMonthChange(parseInt(year), currentMonth);
    setShowSelectors(false);
  };
  
  const handleFileImport = (event) => {
    const file = event.target.files[0];
    if (file) {
      onImport(file);
      event.target.value = ''; // Reset input
    }
  };
  
  const currentYears = Array.from({ length: 11 }, (_, i) => currentYear - 5 + i);
  
  return (
    <header className="bg-white dark:bg-gray-800 shadow-sm border-b border-gray-200 dark:border-gray-700">
      <div className="max-w-6xl mx-auto px-4 py-4">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          {/* Título e navegação */}
          <div className="flex items-center gap-4">
            <h1 className="text-2xl font-bold text-gray-900 dark:text-white flex items-center gap-2">
              <Calendar className="w-6 h-6 text-blue-600" />
              Calendário
            </h1>
            
            <div className="flex items-center gap-2">
              <button
                onClick={handlePrevious}
                className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
                aria-label="Mês anterior"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              
              <button
                onClick={() => setShowSelectors(!showSelectors)}
                className="px-4 py-2 text-lg font-semibold text-gray-900 dark:text-white hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors min-w-[200px]"
              >
                {formatMonthYearCapitalized(currentYear, currentMonth)}
              </button>
              
              <button
                onClick={handleNext}
                className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
                aria-label="Próximo mês"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
              
              <button
                onClick={handleToday}
                className="px-3 py-2 text-sm bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
              >
                Hoje
              </button>
            </div>
          </div>
          
          {/* Controles adicionais */}
          <div className="flex items-center gap-2 flex-wrap">
            {/* Busca */}
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
              <input
                type="text"
                placeholder="Buscar cards..."
                value={searchTerm}
                onChange={(e) => onSearchChange(e.target.value)}
                className="pl-10 pr-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 focus:ring-2 focus:ring-blue-500 focus:border-transparent w-48"
              />
            </div>
            
            {/* Exportar */}
            <button
              onClick={onExport}
              className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
              title="Exportar dados"
            >
              <Download className="w-5 h-5" />
            </button>
            
            {/* Importar */}
            <label className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors cursor-pointer" title="Importar dados">
              <Upload className="w-5 h-5" />
              <input
                type="file"
                accept=".json"
                onChange={handleFileImport}
                className="hidden"
              />
            </label>
            
            {/* Toggle tema */}
            <button
              onClick={onThemeToggle}
              className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
              title={isDarkMode ? 'Modo claro' : 'Modo escuro'}
            >
              {isDarkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
            </button>
          </div>
        </div>
        
        {/* Seletores de mês e ano */}
        {showSelectors && (
          <div className="mt-4 p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* Seletor de mês */}
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Mês
                </label>
                <div className="grid grid-cols-3 gap-2">
                  {MONTHS.map((month, index) => (
                    <button
                      key={month}
                      onClick={() => handleMonthSelect(index)}
                      className={`px-3 py-2 text-sm rounded-lg transition-colors ${
                        index === currentMonth
                          ? 'bg-blue-600 text-white'
                          : 'bg-white dark:bg-gray-600 hover:bg-gray-100 dark:hover:bg-gray-500'
                      }`}
                    >
                      {month}
                    </button>
                  ))}
                </div>
              </div>
              
              {/* Seletor de ano */}
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Ano
                </label>
                <div className="grid grid-cols-3 gap-2">
                  {currentYears.map(year => (
                    <button
                      key={year}
                      onClick={() => handleYearSelect(year)}
                      className={`px-3 py-2 text-sm rounded-lg transition-colors ${
                        year === currentYear
                          ? 'bg-blue-600 text-white'
                          : 'bg-white dark:bg-gray-600 hover:bg-gray-100 dark:hover:bg-gray-500'
                      }`}
                    >
                      {year}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}

export default Header;