/**
 * Funciones auxiliares generales
 * Utilidades que no entran en otras categorías específicas
 */

/**
 * Mezcla un array usando el algoritmo Fisher-Yates
 */
export function mezclarArray<T>(array: T[]): T[] {
  const resultado = [...array];
  for (let i = resultado.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [resultado[i], resultado[j]] = [resultado[j], resultado[i]];
  }
  return resultado;
}

/**
 * Selecciona N elementos aleatorios de un array
 */
export function seleccionarAleatorios<T>(array: T[], cantidad: number): T[] {
  const mezclado = mezclarArray(array);
  return mezclado.slice(0, cantidad);
}

/**
 * Espera un tiempo determinado (para debugging/UX)
 */
export function esperar(ms: number): Promise<void> {
  return new Promise(resolve => setTimeout(resolve, ms));
}

/**
 * Genera un ID único simple
 */
export function generarId(): string {
  return `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
}

/**
 * Trunca un texto si excede cierta longitud
 */
export function truncarTexto(texto: string, maxLength: number): string {
  if (texto.length <= maxLength) return texto;
  return `${texto.substring(0, maxLength)}...`;
}

/**
 * Convierte un string a título capitalizado
 */
export function capitalize(texto: string): string {
  return texto.charAt(0).toUpperCase() + texto.slice(1).toLowerCase();
}

/**
 * Verifica si estamos en el navegador (client-side)
 */
export function esNavegador(): boolean {
  return typeof window !== 'undefined';
}

/**
 * Obtiene un valor del localStorage de forma segura
 */
export function obtenerDeLocalStorage<T>(key: string, valorPorDefecto: T): T {
  if (!esNavegador()) return valorPorDefecto;
  
  try {
    const item = window.localStorage.getItem(key);
    return item ? JSON.parse(item) : valorPorDefecto;
  } catch (error) {
    console.error(`Error al leer ${key} del localStorage:`, error);
    return valorPorDefecto;
  }
}

/**
 * Guarda un valor en localStorage de forma segura
 */
export function guardarEnLocalStorage<T>(key: string, valor: T): boolean {
  if (!esNavegador()) return false;
  
  try {
    window.localStorage.setItem(key, JSON.stringify(valor));
    return true;
  } catch (error) {
    console.error(`Error al guardar ${key} en localStorage:`, error);
    return false;
  }
}

/**
 * Elimina un valor del localStorage de forma segura
 */
export function eliminarDeLocalStorage(key: string): boolean {
  if (!esNavegador()) return false;
  
  try {
    window.localStorage.removeItem(key);
    return true;
  } catch (error) {
    console.error(`Error al eliminar ${key} del localStorage:`, error);
    return false;
  }
}

