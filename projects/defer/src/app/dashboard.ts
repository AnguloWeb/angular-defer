import { Component } from '@angular/core';
import { Encabezado } from './encabezado';
import { TablaPedidos } from './tabla-pedidos';
import { Tarjetas } from './tarjetas';
import { VentasChart } from './ventas-chart';

@Component({
  selector: 'app-dashboard',
  imports: [Encabezado, Tarjetas, TablaPedidos, VentasChart],
  template: `
    <app-encabezado />
    <app-tarjetas />
    <app-tabla-pedidos />
    <h2 data-qa="ventas">Ventas por mes</h2>
    @defer (on viewport; prefetch on idle) {
      <app-ventas-chart />
    } @placeholder {
      <div class="grafico-espacio"></div>
    } @loading (after 100ms; minimum 1s) {
      <div class="grafico-espacio">Cargando gráfico…</div>
    } @error {
      <div class="grafico-espacio">No se pudo cargar el gráfico</div>
    }
  `,
})
export class Dashboard {}
