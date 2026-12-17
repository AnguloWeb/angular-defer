import { Type } from '@angular/core';

/**
 * Registro de widgets: como `loadComponent` en las rutas, cada tipo guarda la función que importa su componente. Cada
 * `import()` es un chunk aparte y nada se descarga hasta que alguien llama a la función.
 */
export const WIDGETS = {
  grafico: () => import('../ventas-chart').then((m) => m.VentasChart),
  pedidos: () => import('../tabla-pedidos').then((m) => m.TablaPedidos),
  resumen: () => import('../tarjetas').then((m) => m.Tarjetas),
} satisfies Record<string, () => Promise<Type<unknown>>>;

export type TipoWidget = keyof typeof WIDGETS;
