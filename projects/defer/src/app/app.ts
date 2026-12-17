import { Component } from '@angular/core';
import { Dashboard } from './dashboard';
import { Descargas } from './descargas';

/** App de la demo: el dashboard real más el panel de descargas. */
@Component({
  selector: 'app-root',
  host: { class: 'demo' },
  imports: [Dashboard, Descargas],
  template: `<app-dashboard /><app-descargas />`,
})
export class App {}
