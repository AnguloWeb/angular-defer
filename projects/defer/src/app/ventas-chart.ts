import {
  Component,
  DestroyRef,
  ElementRef,
  afterNextRender,
  inject,
  viewChild,
} from '@angular/core';
import Chart from 'chart.js/auto';
import { MESES, VENTAS } from './datos';

/** Gráfico de ventas por mes con Chart.js (la librería pesada que se quiere diferir). */
@Component({
  selector: 'app-ventas-chart',
  host: { class: 'grafico' },
  template: `<canvas #lienzo aria-label="Ventas por mes"></canvas>`,
})
export class VentasChart {
  private readonly lienzo =
    viewChild.required<ElementRef<HTMLCanvasElement>>('lienzo');
  private grafico?: Chart;

  constructor() {
    afterNextRender(() => {
      this.grafico = new Chart(this.lienzo().nativeElement, {
        type: 'bar',
        data: {
          labels: MESES,
          datasets: [
            {
              label: 'Ventas (miles)',
              data: VENTAS,
              backgroundColor: '#8fb4e3',
              borderRadius: 6,
            },
          ],
        },
        options: {
          maintainAspectRatio: false,
          plugins: { legend: { display: false } },
          scales: {
            x: { ticks: { color: '#9a968c' }, grid: { display: false } },
            y: { ticks: { color: '#9a968c' }, grid: { color: '#22262e' } },
          },
        },
      });
    });
    inject(DestroyRef).onDestroy(() => this.grafico?.destroy());
  }

  /** Resalta un mes (lo usa la variante de la trampa con ViewChild). */
  resaltar(mes: number) {
    if (!this.grafico) return;
    this.grafico.data.datasets[0].backgroundColor = VENTAS.map((_, i) =>
      i === mes ? '#e7ae83' : '#8fb4e3',
    );
    this.grafico.update();
  }
}
