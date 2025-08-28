// import { Component } from '@angular/core';

// @Component({
//   selector: 'app-sidebar',
//   imports: [],
//   templateUrl: './sidebar.component.html',
//   styleUrl: './sidebar.component.css'
// })
// export class SidebarComponent {

// }


import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';
import { MatListModule } from '@angular/material/list';
import { MatIconModule } from '@angular/material/icon';

@Component({
  selector: 'app-sidebar',
  standalone: true,
  imports: [RouterModule, MatListModule, MatIconModule],
  template: `
    <div class="logo">BugLens</div>
    <mat-nav-list>
      <a mat-list-item routerLink="/">
        <mat-icon matListItemIcon>table_view</mat-icon>
        <span matListItemTitle>Logs</span>
      </a>
      <!-- future items:
      <a mat-list-item routerLink="/overview">
        <mat-icon matListItemIcon>dashboard</mat-icon>
        <span matListItemTitle>Overview</span>
      </a>
      -->
    </mat-nav-list>
  `,
  styles: [`
    .logo { font-weight: 800; padding: 16px 16px 8px; }
    a[mat-list-item] { border-radius: 8px; margin: 2px 8px; }
  `]
})
export class SidebarComponent { }
