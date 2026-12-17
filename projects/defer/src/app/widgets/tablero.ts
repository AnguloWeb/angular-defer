import { Component, signal } from '@angular/core';
import { Encabezado } from '../encabezado';
import { TipoWidget } from './registro';
import { Widget } from './widget';

/** Un tablero que el usuario arma a su gusto: la lista de widgets llega como datos (aquí, fija). */
@Component({
  selector: 'app-root',
  imports: [Encabezado, Widget],
  template: `
    <app-encabezado />
    @for (w of widgets(); track w.id) {
      <app-widget [tipo]="w.tipo" />
    }
  `,
})
export class Tablero {
  protected readonly widgets = signal<{ id: number; tipo: TipoWidget }[]>([
    { id: 1, tipo: 'grafico' },
    { id: 2, tipo: 'pedidos' },
  ]);
}
