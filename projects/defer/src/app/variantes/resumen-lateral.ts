import { Component } from '@angular/core';
import { VentasChart } from '../ventas-chart';

/** Otro componente de la carga inicial que usa el mismo gráfico, sin @defer. */
@Component({
  selector: 'app-resumen-lateral',
  host: { class: 'resumen-lateral' },
  imports: [VentasChart],
  template: `<app-ventas-chart />`,
})
export class ResumenLateral {}
