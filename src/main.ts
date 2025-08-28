// import { bootstrapApplication } from '@angular/platform-browser';
// import { provideHttpClient } from '@angular/common/http';
// import { LogTableComponent } from './app/components/log-table/log-table.component';

// bootstrapApplication(LogTableComponent, {
//   providers: [
//     provideHttpClient()
//   ]
// }).catch(err => console.error(err));


import { bootstrapApplication } from '@angular/platform-browser';
import { provideHttpClient } from '@angular/common/http';
import { provideRouter, Routes } from '@angular/router';
import { provideAnimations } from '@angular/platform-browser/animations';
import { AppComponent } from './app/app.component';

const routes: Routes = [
  { path: '', loadComponent: () => import('./app/components/log-table/log-table.component').then(m => m.LogTableComponent) },
  // future: { path: 'overview', loadComponent: () => import('...').then(m => m.OverviewComponent) },
];

bootstrapApplication(AppComponent, {
  providers: [
    provideHttpClient(),
    provideRouter(routes),
    provideAnimations()
  ]
}).catch(console.error);
