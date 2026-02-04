import { Directive, ElementRef, Input, OnChanges, Renderer2, SimpleChanges } from '@angular/core';

@Directive({
  selector: '[appHighlightChange]',
  standalone: true
})
export class HighlightChangeDirective implements OnChanges {
  // Recibe el precio actual para comparar con el anterior 
  @Input() appHighlightChange: number = 0; 

  constructor(private el: ElementRef, private renderer: Renderer2) {}

  ngOnChanges(changes: SimpleChanges) {
    const change = changes['appHighlightChange'];
    // Solo actuamos si no es la primera vez que carga 
    if (change && !change.firstChange) {
      const prev = change.previousValue;
      const curr = change.currentValue;

      // Si el precio actual es mayor al anterior: Verde, si no: Rojo 
      const color = curr > prev ? '#d4edda' : '#f8d7da';
      
      this.renderer.setStyle(this.el.nativeElement, 'backgroundColor', color);

      // Quitamos el color después de 300ms para crear el efecto "flash" 
      setTimeout(() => {
        this.renderer.setStyle(this.el.nativeElement, 'backgroundColor', 'transparent');
      }, 300);
    }
  }
}
