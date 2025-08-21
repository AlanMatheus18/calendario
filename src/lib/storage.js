const KEY = 'calendar.cards.v1';
const THEME_KEY = 'calendar.theme';

export function loadStore() {
  try {
    return JSON.parse(localStorage.getItem(KEY)) || {};
  } catch {
    return {};
  }
}

export function saveStore(store) {
  localStorage.setItem(KEY, JSON.stringify(store));
}

export function upsertCard(store, card) {
  const day = card.dateISO;
  const list = store[day] ? [...store[day]] : [];
  const idx = list.findIndex(c => c.id === card.id);
  
  if (idx >= 0) {
    list[idx] = card;
  } else {
    list.push(card);
  }
  
  // Ordenar por time (se existir) e depois por createdAt
  list.sort((a, b) => {
    const timeA = a.time || '';
    const timeB = b.time || '';
    if (timeA !== timeB) {
      return timeA.localeCompare(timeB);
    }
    return a.createdAt.localeCompare(b.createdAt);
  });
  
  return { ...store, [day]: list };
}

export function deleteCard(store, dayISO, id) {
  const list = (store[dayISO] || []).filter(c => c.id !== id);
  const next = { ...store };
  
  if (list.length) {
    next[dayISO] = list;
  } else {
    delete next[dayISO];
  }
  
  return next;
}

export function moveCard(store, fromISO, toISO, id) {
  const source = store[fromISO] || [];
  const card = source.find(c => c.id === id);
  
  if (!card) return store;
  
  let next = deleteCard(store, fromISO, id);
  const moved = { 
    ...card, 
    dateISO: toISO, 
    updatedAt: new Date().toISOString() 
  };
  next = upsertCard(next, moved);
  
  return next;
}

// Funções de tema
export function loadTheme() {
  try {
    return localStorage.getItem(THEME_KEY) || 'light';
  } catch {
    return 'light';
  }
}

export function saveTheme(theme) {
  localStorage.setItem(THEME_KEY, theme);
}

// Funções de exportar/importar
export function exportData(store) {
  const data = {
    version: '1.0',
    exportedAt: new Date().toISOString(),
    cards: store
  };
  
  const blob = new Blob([JSON.stringify(data, null, 2)], { 
    type: 'application/json' 
  });
  
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `calendario-${new Date().toISOString().split('T')[0]}.json`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

export function importData(file, currentStore, onSuccess, onError) {
  const reader = new FileReader();
  
  reader.onload = (e) => {
    try {
      const data = JSON.parse(e.target.result);
      
      if (!data.cards || typeof data.cards !== 'object') {
        throw new Error('Formato de arquivo inválido');
      }
      
      // Mesclar dados, gerando novos IDs em caso de conflito
      let mergedStore = { ...currentStore };
      
      Object.entries(data.cards).forEach(([dateISO, cards]) => {
        if (Array.isArray(cards)) {
          cards.forEach(card => {
            // Verificar se já existe um card com o mesmo ID
            const existingCard = Object.values(mergedStore)
              .flat()
              .find(c => c.id === card.id);
            
            if (existingCard) {
              // Gerar novo ID em caso de conflito
              card.id = generateId();
            }
            
            mergedStore = upsertCard(mergedStore, {
              ...card,
              updatedAt: new Date().toISOString()
            });
          });
        }
      });
      
      onSuccess(mergedStore);
    } catch (error) {
      onError(error.message);
    }
  };
  
  reader.onerror = () => {
    onError('Erro ao ler o arquivo');
  };
  
  reader.readAsText(file);
}