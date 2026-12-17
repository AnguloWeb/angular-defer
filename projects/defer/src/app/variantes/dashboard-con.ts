import { Component } from '@angular/core';
import { Encabezado } from '../encabezado';
import { TablaPedidos } from '../tabla-pedidos';
import { Tarjetas } from '../tarjetas';
import { VentasChart } from '../ventas-chart';

/** Medición «con @defer»: lo único que cambia es el bloque, sin prefetch. */
@Component({
  selector: 'app-root',
  imports: [Encabezado, Tarjetas, TablaPedidos, VentasChart],
  template: `
    <app-encabezado />
    <app-tarjetas />
    <app-tabla-pedidos />
    <h2>Ventas por mes</h2>
    @defer (on viewport) {
      <app-ventas-chart />
    } @placeholder {
      <div class="grafico-espacio"></div>
    }
  `,
})
export class DashboardCon {}
