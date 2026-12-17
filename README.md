# @defer en Angular

El código del video **@defer en Angular** del canal: el dashboard de la demo y sus variantes medidas.

▶ Video: https://www.youtube.com/watch?v=rFm8-nKJE6A

Angular 22, componentes standalone y código formateado con Prettier.

## Qué hay aquí

El mismo dashboard (tarjetas y tabla arriba, un gráfico de Chart.js abajo) en varias apps; cada una tiene su
`main.*.ts` en `projects/defer/src/`:

| App | Qué cambia |
|---|---|
| `defer-demo` | La app del video: `@defer (on viewport; prefetch on idle)` con `@placeholder`, `@loading` y `@error`, y un panel que muestra el JavaScript que se descarga |
| `defer-sin` | El gráfico se importa y se usa como siempre |
| `defer-con` | Lo único que cambia: `@defer (on viewport)` con un placeholder del mismo alto |
| `defer-viewchild` | Trampa: el mismo `@defer` más un `viewChild` al gráfico (deja de separarse en su chunk) |
| `defer-otro` | Trampa: otro componente inicial usa el gráfico sin `@defer` |
| `defer-libreria` | Trampa: `main` importa Chart.js para registrarla |
| `defer-widgets` | Carga de componentes por código: `import()` por tipo de widget, `resource` y `NgComponentOutlet` |

Compila `defer-sin` y `defer-con` y compara la tabla «Initial» de `ng build`: con `@defer`, el gráfico y Chart.js pasan
a un chunk lazy. Con las trampas, vuelven al inicial.

## Cómo correrlo

Necesitas Node.js 24.15 o más nuevo (el que pide Angular CLI 22.3).

```bash
npm install
npx ng serve defer-demo        # http://localhost:4200
npx ng build defer-demo        # build de producción en dist/defer-demo
```

## Licencia

MIT. Úsalo, cópialo y adáptalo para tus proyectos.
