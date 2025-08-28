// import { Component } from '@angular/core';

// @Component({
//   selector: 'app-topbar',
//   imports: [],
//   templateUrl: './topbar.component.html',
//   styleUrl: './topbar.component.css'
// })
// export class TopbarComponent {

// }


import { Component } from '@angular/core';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';

@Component({
  selector: 'app-topbar',
  standalone: true,
  imports: [MatToolbarModule, MatButtonModule, MatIconModule],
  template: `
    <mat-toolbar color="primary" class="topbar">
      <span class="brand">BugLens</span>
      <span class="spacer"></span>
      <button mat-icon-button aria-label="refresh" (click)="refresh.emit()">
        <mat-icon>refresh</mat-icon>
      </button>
    </mat-toolbar>
  `,
  styles: [`
    .topbar { position: sticky; top: 0; z-index: 100; }
    .brand { font-weight: 700; letter-spacing: .3px; }
    .spacer { flex: 1 1 auto; }
  `]
})
export class TopbarComponent {
  refresh = { emit: () => location.reload() };
  onSearch(e: KeyboardEvent) {
    const term = (e.target as HTMLInputElement).value.trim();
    // TODO: emit via a Subject or Router query param; for now log:
    console.log('search:', term);
  }

}
