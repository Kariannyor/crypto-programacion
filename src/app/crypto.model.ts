// src/app/crypto.model.ts

// Una interfaz es como un "contrato". 
// Define que cada objeto de criptomoneda DEBE tener estas propiedades.
export interface CryptoData {
  id: string;          // Ejemplo: 'BTC'
  nombre: string;      // Ejemplo: 'Bitcoin'
  precio: number;      // El valor actual
  variacion: number;   // El porcentaje que vimos en tu imagen (25.77%)
  tendencia: 'up' | 'dwn'; // Solo permitimos dos valores: arriba o abajo
}