import { ApplicationConfig, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideHttpClient, withInterceptors } from '@angular/common/http';
import { provideRouter } from '@angular/router';

import { inject } from '@angular/core';
import { AuthService } from './core/services/auth.service';
import { environment } from '../environments/environment';
import { routes } from './app.routes';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideRouter(routes),
    provideHttpClient(withInterceptors([(req,next)=>{const token=inject(AuthService).token();return next(token && req.url.startsWith(environment.apiUrl+'/') ? req.clone({setHeaders:{Authorization:'Bearer '+token}}):req); }]))
  ]
};
