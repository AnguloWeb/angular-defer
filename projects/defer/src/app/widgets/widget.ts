import { NgComponentOutlet } from '@angular/common';
import { Component, input, resource } from '@angular/core';
import { TipoWidget, WIDGETS } from './registro';

/**
 * Nodo: recibe el tipo, descarga SU componente y lo renderiza. Si la descarga falla, `reload()` vuelve a llamar al
 * loader y el navegador vuelve a pedir el chunk (con @defer, el bloque se quedaría en @error hasta recargar la página).
 */
@Component({
  selector: 'app-widget',
  imports: [NgComponentOutlet],
  template: `
    @if (componente.error()) {
      <p>No se pudo cargar el widget</p>
      <button (click)="componente.reload()">Reintentar</button>
    } @else {
      <ng-container *ngComponentOutlet="componente.value() ?? null" />
    }
  `,
})
export class Widget {
  readonly tipo = input.required<TipoWidget>();

  protected readonly componente = resource({
    params: () => this.tipo(),
    loader: ({ params }) => WIDGETS[params](),
  });
}
