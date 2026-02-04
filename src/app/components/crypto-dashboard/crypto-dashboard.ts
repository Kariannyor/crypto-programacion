import { Component, OnInit, ChangeDetectionStrategy, inject, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CryptoDataService } from '../../services/crypto-data.service';
import { HighlightChangeDirective } from '../../directives/highlight-change.directive';
import { FormsModule } from '@angular/forms'; // Necesario para el umbral

@Component({
  selector: 'app-crypto-dashboard',
  standalone: true,
  // Añadimos FormsModule para capturar el valor del umbral
  imports: [CommonModule, HighlightChangeDirective, FormsModule], 
  templateUrl: './crypto-dashboard.html',
  styleUrls: ['./crypto-dashboard.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush 
})
export class CryptoDashboardComponent implements OnInit {
  private cryptoService = inject(CryptoDataService);
  
  // Umbral de alerta definido por el usuario (Requisito 1.5)
  umbralAlerta = signal<number>(100000); 

  workerStats = signal<any>({ promedio: 0 });
  cryptos = this.cryptoService.cryptos;

  ngOnInit() {
    this.initWorker();
  }

  initWorker() {
    if (typeof Worker !== 'undefined') {
      const worker = new Worker(new URL('../../app.worker', import.meta.url));
      setInterval(() => {
        worker.postMessage(this.cryptos());
      }, 1000);
      worker.onmessage = ({ data }) => {
        this.workerStats.set(data);
      };
    }
  }
}