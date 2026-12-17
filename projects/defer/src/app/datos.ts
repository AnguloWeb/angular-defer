/** Datos fijos del dashboard (deterministas para grabar y medir). */
export const MESES = [
  'Ene',
  'Feb',
  'Mar',
  'Abr',
  'May',
  'Jun',
  'Jul',
  'Ago',
  'Sep',
  'Oct',
  'Nov',
  'Dic',
];
export const VENTAS = [42, 48, 45, 53, 58, 61, 57, 66, 72, 69, 78, 84];

export const TARJETAS = [
  {
    titulo: 'Ventas del mes',
    valor: '$84.200',
    cambio: '+7,7 % frente a noviembre',
  },
  { titulo: 'Pedidos', valor: '1.326', cambio: '+5,1 %' },
  { titulo: 'Ticket promedio', valor: '$63,50', cambio: '+2,4 %' },
  { titulo: 'Clientes nuevos', valor: '214', cambio: '+11,0 %' },
];

const CLIENTES = [
  'Ana Ruiz',
  'Luis Pardo',
  'Marta Gil',
  'Jorge Peña',
  'Sara Vidal',
  'Pablo Rey',
  'Laura Soto',
];
const ESTADOS = ['Pagado', 'Enviado', 'Pagado', 'Entregado', 'Pendiente'];
export const PEDIDOS = Array.from({ length: 20 }, (_, i) => ({
  id: 4180 - i,
  cliente: CLIENTES[i % CLIENTES.length],
  fecha: `${String(30 - i).padStart(2, '0')}/11/2026`,
  estado: ESTADOS[i % ESTADOS.length],
  total: (37 + ((i * 53) % 210) + 0.5 * (i % 2)).toFixed(2),
}));
