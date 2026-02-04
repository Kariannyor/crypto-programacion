import { Directive, ElementRef, Input, OnChanges, Renderer2, SimpleChanges } from '@angular/core';

@Directive({
  selector: '[appHighlightChange]',
  standalone: true
})
export class HighlightChangeDirective implements OnChanges {
  @Input() appHighlightChange: number = 0; // Recibe el precio

  constructor(private el: ElementRef, private renderer: Renderer2) {}

  ngOnChanges(changes: SimpleChanges) {
    const change = changes['appHighlightChange'];
    if (change && !change.firstChange) {
      const prev = change.previousValue;
      const curr = change.currentValue;

      // Determinamos el color según si subió o bajó
      const color = curr > prev ? '#2ecc71' : '#e74c3c';
      
      // Aplicamos el efecto visual (flash)
      this.renderer.setStyle(this.el.nativeElement, 'backgroundColor', color);
      this.renderer.setStyle(this.el.nativeElement, 'transition', 'none');

      // Quitamos el efecto después de 100ms
      setTimeout(() => {
        this.renderer.setStyle(this.el.nativeElement, 'backgroundColor', 'transparent');
        this.renderer.setStyle(this.el.nativeElement, 'transition', 'background-color 0.5s ease');
      }, 100);
    }
  }
}