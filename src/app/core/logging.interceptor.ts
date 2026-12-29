import { HttpInterceptorFn } from '@angular/common/http';
import { tap } from 'rxjs';

// FUNCTIONAL INTERCEPTOR: runs for EVERY HttpClient request, like a security guard at a gate.
// Here we (1) add a header to each request and (2) log how long each call took.
export const loggingInterceptor: HttpInterceptorFn = (req, next) => {
  const started = performance.now();

  const withHeader = req.clone({ setHeaders: { 'X-Training-App': 'angular-task-manager' } });

  return next(withHeader).pipe(
    tap({
      next: (event) => {
        // HttpClient emits several events; the response one has a status
        if ('status' in event) {
          const ms = Math.round(performance.now() - started);
          console.log(`[HTTP] ${req.method} ${req.url} -> ${event.status} (${ms}ms)`);
        }
      },
      error: (err) => console.warn(`[HTTP] ${req.method} ${req.url} FAILED`, err.status),
    }),
  );
};
