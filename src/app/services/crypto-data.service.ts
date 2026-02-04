// src/app/services/crypto-data.service.ts
import { Injectable, signal } from '@angular/core';
import { interval } from 'rxjs';
import { CryptoData } from '../crypto.model';

@Injectable({
  providedIn: 'root'
})
export class CryptoDataService {
  // 1. Usamos un Signal (como pide el PDF) para guardar la lista de criptos.
  // Es un "contenedor reactivo".
  public cryptos = signal<CryptoData[]>([
    { id: '1', nombre: 'BITCOIN', precio: 118948.27, variacion: 25.77, tendencia: 'up' },
    { id: '2', nombre: 'ETHEREUM', precio: 3737.28, variacion: 11.70, tendencia: 'up' },
    { id: '3', nombre: 'SOLANA', precio: 188.57, variacion: 5.12, tendencia: 'up' },
    { id: '4', nombre: 'POLKADOT', precio: 4.09, variacion: 2.15, tendencia: 'dwn' },
    { id: '5', nombre: 'BINANCE', precio: 778.80, variacion: 10.17, tendencia: 'up' }
  ]);

  constructor() {
    // 2. Iniciamos el simulador: cada 200ms ejecutamos un cambio.
    interval(1000).subscribe(() => {
      this.actualizarPrecios();
    });
  }

  private actualizarPrecios() {
    // 3. Mapeamos (recorremos) el array para cambiar los precios al azar
    const nuevosDatos = this.cryptos().map(crypto => {
      const cambio = (Math.random() - 0.5) * 10; // Genera un cambio pequeño
      const nuevoPrecio = crypto.precio + cambio;
      
      return {
        ...crypto,
        tendencia: nuevoPrecio > crypto.precio ? 'up' : 'dwn',
        precio: nuevoPrecio,
        variacion: Math.random() * 30 // Simulamos una variación para la vista
      } as CryptoData;
    });

    // 4. Actualizamos el Signal. Esto avisará a la pantalla automáticamente.
    this.cryptos.set(nuevosDatos);
  }
}