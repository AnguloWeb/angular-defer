import { Component } from '@angular/core';
import { PEDIDOS } from './datos';

@Component({
  selector: 'app-tabla-pedidos',
  template: `
    <h2>Últimos pedidos</h2>
    <table>
      <thead>
        <tr>
          <th>Pedido</th>
          <th>Cliente</th>
          <th>Fecha</th>
          <th>Estado</th>
          <th>Total</th>
        </tr>
      </thead>
      <tbody>
        @for (p of pedidos; track p.id) {
          <tr>
            <td>#{{ p.id }}</td>
            <td>{{ p.cliente }}</td>
            <td>{{ p.fecha }}</td>
            <td>{{ p.estado }}</td>
            <td class="monto">\${{ p.total }}</td>
          </tr>
        }
      </tbody>
    </table>
  `,
})
export class TablaPedidos {
  protected readonly pedidos = PEDIDOS;
}
