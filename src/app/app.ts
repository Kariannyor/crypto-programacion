// src/app/app.ts
import { Component } from '@angular/core';
import { CryptoDashboardComponent } from './components/crypto-dashboard/crypto-dashboard';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CryptoDashboardComponent], 
  template: `<app-crypto-dashboard></app-crypto-dashboard>`
})
export class AppComponent {}