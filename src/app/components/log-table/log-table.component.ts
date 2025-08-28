// import { Component, OnInit, ViewChild, AfterViewInit } from '@angular/core';
// import { CommonModule } from '@angular/common';
// import { HttpClientModule } from '@angular/common/http';

// import { MatCardModule } from '@angular/material/card';
// import { MatTableModule, MatTableDataSource } from '@angular/material/table';
// import { MatPaginatorModule, MatPaginator } from '@angular/material/paginator';

// import { LogService } from '../../log.service';
// import { LogEntry } from '../../models/log-entry.model';

// @Component({
//   selector: 'app-log-table',
//   standalone: true,
//   imports: [CommonModule, HttpClientModule, MatCardModule, MatTableModule, MatPaginatorModule],
//   templateUrl: './log-table.component.html',
//   styleUrls: ['./log-table.component.css'],
//   providers: [LogService]
// })
// export class LogTableComponent implements OnInit, AfterViewInit {
//   logs = new MatTableDataSource<LogEntry>([]);
//   // displayedColumns: string[] = ['error_message', 'url', 'server_received_at', 'stack_trace'];
//   // displayedColumns: string[] = ['message', 'url', 'server_received_at', 'stack'];
//   displayedColumns: string[] = [
//     'message',
//     'url',
//     'status',
//     'method',
//     'browser',
//     'server_received_at',
//     'timestamp',
//     'fileName',
//     'lineNumber',
//     'columnNumber',
//     'stack'
//   ];

//   totalLogs = 0;
//   currentPage = 1;

//   @ViewChild(MatPaginator) paginator!: MatPaginator;

//   constructor(private logService: LogService) { }

//   ngOnInit(): void {
//     this.fetchLogs();
//   }

//   ngAfterViewInit(): void {
//     this.logs.paginator = this.paginator;
//   }

//   fetchLogs(page: number = this.currentPage) {
//     this.logService.getLogs(page, 10, 'server_received_at', 'desc', {}).subscribe({
//       next: (res) => {
//         const rows = Array.isArray(res.items) ? res.items : [];  // Ensure that items is handled
//         this.logs.data = rows;
//         this.totalLogs = res.total || rows.length;  // Use total from response or rows.length
//       },
//       error: (err) => {
//         console.error('fetchLogs error', err);
//         this.logs.data = [];
//         this.totalLogs = 0;
//       }
//     });
//   }

//   onPageChange(e: any) {
//     this.currentPage = e.pageIndex + 1;
//     this.fetchLogs();
//   }
// }


import { Component, OnInit, ViewChild, AfterViewInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpClientModule } from '@angular/common/http';

import { MatCardModule } from '@angular/material/card';
import { MatTableModule, MatTableDataSource } from '@angular/material/table';
import { MatPaginatorModule, MatPaginator } from '@angular/material/paginator';
import { MatSortModule, MatSort } from '@angular/material/sort';
import { MatTooltipModule } from '@angular/material/tooltip';

import { LogService } from '../../log.service';
import { LogEntry } from '../../models/log-entry.model';

@Component({
  selector: 'app-log-table',
  standalone: true,
  imports: [
    CommonModule,
    HttpClientModule,
    MatCardModule,
    MatTableModule,
    MatPaginatorModule,
    MatSortModule,
    MatTooltipModule
  ],
  templateUrl: './log-table.component.html',
  styleUrls: ['./log-table.component.css'],
  providers: [LogService]
})
export class LogTableComponent implements OnInit, AfterViewInit {
  logs = new MatTableDataSource<LogEntry>([]);

  // columns you’ll see in the table
  displayedColumns: string[] = [
    'message',
    'url',
    'status',
    'method',
    'browser',
    'server_received_at',
    'timestamp',
    'fileName',
    'lineNumber',
    'columnNumber',
    'stack'
  ];

  totalLogs = 0;
  currentPage = 1;

  @ViewChild(MatPaginator) paginator!: MatPaginator;
  @ViewChild(MatSort) sort!: MatSort;

  constructor(private logService: LogService) { }

  ngOnInit(): void {
    this.fetchLogs();
  }

  ngAfterViewInit(): void {
    this.logs.paginator = this.paginator;
    this.logs.sort = this.sort;
  }

  fetchLogs(page: number = this.currentPage) {
    this.logService.getLogs(page, 10, 'server_received_at', 'desc', {}).subscribe({
      next: (res) => {
        const rows: LogEntry[] = Array.isArray(res.items) ? res.items : [];
        this.logs.data = rows;
        this.totalLogs = res.total ?? rows.length ?? 0;
      },
      error: (err) => {
        console.error('fetchLogs error', err);
        this.logs.data = [];
        this.totalLogs = 0;
      }
    });
  }

  onPageChange(e: any) {
    this.currentPage = e.pageIndex + 1;
    this.fetchLogs();
  }

  // compact label for long user-agent
  shortUA(ua?: string | null): string {
    if (!ua) return '';
    const chrome = /Chrome\/(\S+)/.exec(ua)?.[1];
    const edge = /Edg\/(\S+)/.exec(ua)?.[1];
    const browser = edge ? `Edge/${edge}` : chrome ? `Chrome/${chrome}` : 'Browser';
    const os = /Windows NT 10\.0/.test(ua) ? 'Win10' : /Windows NT 11/.test(ua) ? 'Win11'
      : /Mac OS X/.test(ua) ? 'macOS' : /Linux/.test(ua) ? 'Linux' : '';
    return [browser, os].filter(Boolean).join(' • ');
  }

  copy(text?: string | null) {
    if (!text) return;
    navigator.clipboard?.writeText(text).catch(() => { });
  }
}
