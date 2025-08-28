// import { Component } from '@angular/core';

// @Component({
//   selector: 'app-stats-cards',
//   imports: [],
//   templateUrl: './stats-cards.component.html',
//   styleUrl: './stats-cards.component.css'
// })
// export class StatsCardsComponent {

// }


import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';

@Component({
  selector: 'app-stats-cards',
  standalone: true,
  imports: [CommonModule, MatCardModule],
  template: `
    <div class="cards">
      <mat-card class="card" *ngFor="let s of stats">
        <div class="label">{{s.label}}</div>
        <div class="value">{{s.value}}</div>
      </mat-card>
    </div>
  `,
  styles: [`
    .cards { display:flex; gap:12px; flex-wrap:wrap; margin-bottom:12px; }
    .card { padding:12px 16px; border-radius:12px; flex:1 1 200px; }
    .label { opacity:.7; font-size:12px; }
    .value { font-size:20px; font-weight:700; margin-top:6px; }
  `]
})
export class StatsCardsComponent {
  @Input() stats: { label: string; value: number | string }[] = [];
}
