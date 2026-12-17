import { Component } from '@angular/core';
import { Encabezado } from '../encabezado';
import { TablaPedidos } from '../tabla-pedidos';
import { Tarjetas } from '../tarjetas';
import { VentasChart } from '../ventas-chart';
import { ResumenLateral } from './resumen-lateral';

/** Trampa: el @defer está bien escrito, pero otro componente inicial usa el gráfico sin @defer. */
@Component({
  selector: 'app-root',
  imports: [
    Encabezado,
    Tarjetas,
    ResumenLateral,
    TablaPedidos,
    VentasChart,
  ],
  template: `
    <app-encabezado />
    <app-tarjetas />
    <app-resumen-lateral />
    <app-tabla-pedidos />
    <h2>Ventas por mes</h2>
    @defer (on viewport) {
      <app-ventas-chart />
    } @placeholder {
      <div class="grafico-espacio"></div>
    }
  `,
})
export class DashboardOtro {}
