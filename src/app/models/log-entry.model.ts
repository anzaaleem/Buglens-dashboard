// log-entry.model.ts
// export interface LogEntry {
//     error_message: string;
//     url: string;
//     server_received_at: string;
//     stack_trace: string;
// }


//  export interface LogEntry {
//    message: string | null;
//    url: string | null;
//    server_received_at: string;   // ISO string from API
//    stack: string | null;
//  }

// export interface LogEntry {
//     message: string | null;
//     stack: string | null;
//     url: string | null;

//     // extra columns you want to show:
//     status?: number | null;
//     method?: string | null;
//     browser?: string | null;
//     referer?: string | null;

//     fileName?: string | null;
//     lineNumber?: number | null;
//     columnNumber?: number | null;

//     // times
//     server_received_at: string;     // ISO string from API (already present)
//     timestamp?: string | null;      // client time if provided
// }


// log-entry.model.ts
export interface LogEntry {
    message: string | null;
    stack: string | null;
    url: string | null;

    status?: number | null;
    method?: string | null;
    browser?: string | null;
    referer?: string | null;

    fileName?: string | null;
    lineNumber?: number | null;
    columnNumber?: number | null;

    // times
    server_received_at: string;     // ISO string from API
    timestamp?: string | null;      // client time (optional)
}
