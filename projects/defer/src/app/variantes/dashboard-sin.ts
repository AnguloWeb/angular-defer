import { Component } from '@angular/core';
import { Encabezado } from '../encabezado';
import { TablaPedidos } from '../tabla-pedidos';
import { Tarjetas } from '../tarjetas';
import { VentasChart } from '../ventas-chart';

/** Medición «sin @defer»: el gráfico se importa y se usa como siempre. */
@Component({
  selector: 'app-root',
  imports: [Encabezado, Tarjetas, TablaPedidos, VentasChart],
  template: `
    <app-encabezado />
    <app-tarjetas />
    <app-tabla-pedidos />
    <h2>Ventas por mes</h2>
    <app-ventas-chart />
  `,
})
export class DashboardSin {}
