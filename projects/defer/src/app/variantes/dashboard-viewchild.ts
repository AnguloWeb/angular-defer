import { Component, viewChild } from '@angular/core';
import { Encabezado } from '../encabezado';
import { TablaPedidos } from '../tabla-pedidos';
import { Tarjetas } from '../tarjetas';
import { VentasChart } from '../ventas-chart';

/** Trampa: el mismo @defer, más un ViewChild al gráfico para llamar uno de sus métodos. */
@Component({
  selector: 'app-root',
  imports: [Encabezado, Tarjetas, TablaPedidos, VentasChart],
  template: `
    <app-encabezado />
    <app-tarjetas />
    <app-tabla-pedidos />
    <h2>
      Ventas por mes
      <button (click)="resaltarDiciembre()">Resaltar diciembre</button>
    </h2>
    @defer (on viewport) {
      <app-ventas-chart />
    } @placeholder {
      <div class="grafico-espacio"></div>
    }
  `,
})
export class DashboardViewChild {
  private readonly grafico = viewChild(VentasChart);

  protected resaltarDiciembre() {
    this.grafico()?.resaltar(11);
  }
}
