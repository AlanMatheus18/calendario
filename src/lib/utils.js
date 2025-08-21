// Utilitário para gerar IDs únicos
export function generateId() {
  if (typeof crypto !== 'undefined' && crypto.randomUUID) {
    return crypto.randomUUID();
  }
  // Fallback simples se crypto.randomUUID não estiver disponível
  return 'id-' + Date.now() + '-' + Math.random().toString(36).substring(2, 9);
}

// Utilitário para classes condicionais
export function cn(...classes) {
  return classes.filter(Boolean).join(' ');
}