import { bootstrapApplication } from '@angular/platform-browser';
import { Chart, registerables } from 'chart.js';
import { DashboardCon } from './app/variantes/dashboard-con';

/** Trampa: el mismo @defer que «con», pero el arranque importa la librería para registrarla. */
Chart.register(...registerables);
Chart.defaults.font.family = 'system-ui, sans-serif';

bootstrapApplication(DashboardCon).catch((err) => console.error(err));
