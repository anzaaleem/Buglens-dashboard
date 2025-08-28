// import { Routes } from '@angular/router';

// export const routes: Routes = [];


import { Routes } from '@angular/router';
import { LogTableComponent } from './components/log-table/log-table.component';
import { StatsCardsComponent } from './components/stats-cards/stats-cards.component';

export const routes: Routes = [
  { path: '', component: LogTableComponent },  // Default route
  { path: 'stats', component: StatsCardsComponent },  // Stats page route
];
