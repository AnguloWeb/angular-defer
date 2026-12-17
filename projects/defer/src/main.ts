import { bootstrapApplication } from '@angular/platform-browser';
import { App } from './app/app';

/** Demo del video: dashboard con @defer (on viewport; prefetch on idle) y panel de descargas. */
bootstrapApplication(App).catch((err) => console.error(err));
