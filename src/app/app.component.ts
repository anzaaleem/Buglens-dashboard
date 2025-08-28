// import { MatTableModule } from '@angular/material/table';
// import { MatPaginatorModule } from '@angular/material/paginator';
// import { MatCardModule } from '@angular/material/card';  // For Stats Cards
// import { Component } from '@angular/core';
// import { RouterOutlet } from '@angular/router';
// import { SidebarComponent } from "./components/sidebar/sidebar.component";
// import { TopbarComponent } from "./components/topbar/topbar.component";  // Import RouterOutlet
// import { CommonModule } from '@angular/common';

// @Component({
//   selector: 'app-root',
//   imports: [SidebarComponent, TopbarComponent, CommonModule, RouterOutlet, MatTableModule, MatPaginatorModule, MatCardModule],  // Make sure RouterOutlet is imported here
//   templateUrl: './app.component.html',
//   styleUrls: ['./app.component.css']  // Corrected to 'styleUrls' (plural)
// })
// export class AppComponent {
//   title = 'buglens-dashboard';
// }


import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterOutlet } from '@angular/router';

import { MatSidenavModule } from '@angular/material/sidenav';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatListModule } from '@angular/material/list';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';

import { TopbarComponent } from './components/topbar/topbar.component';
import { SidebarComponent } from './components/sidebar/sidebar.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    CommonModule, RouterOutlet,
    MatSidenavModule, MatToolbarModule, MatListModule, MatIconModule, MatButtonModule,
    TopbarComponent, SidebarComponent
  ],
  template: `
    <mat-sidenav-container class="shell">
      <mat-sidenav mode="side" opened class="side">
        <app-sidebar></app-sidebar>
      </mat-sidenav>

      <mat-sidenav-content>
        <app-topbar></app-topbar>
        <div class="content">
          <router-outlet></router-outlet>
        </div>
      </mat-sidenav-content>
    </mat-sidenav-container>
  `,
  styleUrls: ['./app.component.css']
})
export class AppComponent { }
