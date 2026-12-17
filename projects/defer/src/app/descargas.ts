import { Component, DestroyRef, inject, signal } from '@angular/core';

type Descarga = { nombre: string; kb: number; inicial: boolean };

/**
 * Panel de la demo: lista en vivo cada archivo .js que pidió el navegador (PerformanceObserver de tipo
 * `resource`). Es dato real de la app: así se ven el JS inicial, el prefetch y el chunk del gráfico sin DevTools.
 */
@Component({
  selector: 'app-descargas',
  host: { class: 'descargas', 'data-qa': 'descargas' },
  template: `
    <h3>JavaScript descargado</h3>
    @for (d of descargas(); track d.nombre) {
      <div
        class="descarga"
        [class.diferida]="!d.inicial"
        data-qa="descarga"
      >
        <span>{{ d.nombre }}</span>
        <span>{{ d.kb }} KB</span>
      </div>
    }
  `,
})
export class Descargas {
  protected readonly descargas = signal<Descarga[]>([]);

  constructor() {
    // El primer aviso trae lo que ya se descargó al arrancar (buffered): el paquete inicial. Lo que llega después
    // (el prefetch, el chunk del @defer) es diferido.
    let primero = true;
    const observador = new PerformanceObserver((lista) => {
      const nuevas = (lista.getEntries() as PerformanceResourceTiming[])
        .filter((e) => new URL(e.name).pathname.endsWith('.js'))
        .map((e) => ({
          nombre: new URL(e.name).pathname.slice(1),
          kb: Math.round(e.encodedBodySize / 102.4) / 10,
          inicial: primero,
        }));
      primero = false;
      if (nuevas.length) this.descargas.update((d) => [...d, ...nuevas]);
    });
    observador.observe({ type: 'resource', buffered: true });
    inject(DestroyRef).onDestroy(() => observador.disconnect());
  }
}
