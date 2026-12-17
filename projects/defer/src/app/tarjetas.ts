import { Component } from '@angular/core';
import { TARJETAS } from './datos';

@Component({
  selector: 'app-tarjetas',
  host: { class: 'tarjetas' },
  template: `
    @for (t of tarjetas; track t.titulo) {
      <article class="tarjeta">
        <span>{{ t.titulo }}</span>
        <strong>{{ t.valor }}</strong>
        <small>{{ t.cambio }}</small>
      </article>
    }
  `,
})
export class Tarjetas {
  protected readonly tarjetas = TARJETAS;
}
