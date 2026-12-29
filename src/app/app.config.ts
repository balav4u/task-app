import { ApplicationConfig, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideRouter, withComponentInputBinding } from '@angular/router';
import { provideHttpClient, withInterceptors } from '@angular/common/http';

import { routes } from './app.routes';
import { loggingInterceptor } from './core/logging.interceptor';

// This is the "settings file" of the app: we switch on the features we want.
export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideRouter(routes, withComponentInputBinding()), // router + route params as inputs
    provideHttpClient(withInterceptors([loggingInterceptor])), // HttpClient + our interceptor
  ],
};
