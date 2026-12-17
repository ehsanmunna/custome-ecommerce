import { ApplicationConfig } from '@angular/core';
import { provideHttpClient, withInterceptors } from '@angular/common/http';
import { provideRouter } from '@angular/router';
import { routes } from './app.routes';
import { ADMIN_AUTH_CONFIG, defaultAdminAuthConfig } from './auth/auth.config';
import { authInterceptor } from './core/http/auth.interceptor';
import { provideClientConfig } from './core/config/client-config.service';
import { provideClientTheme } from './core/theme/client-preset';
import { provideAdminTransloco, provideClientLanguage } from './core/i18n/admin-transloco';
import { providePrimeNG } from 'primeng/config';
import Aura from '@primeuix/themes/aura';

const apiBaseUrl = process.env['ADMIN_API_BASE_URL'] || defaultAdminAuthConfig.apiBaseUrl;

export const appConfig: ApplicationConfig = {
  providers: [
    provideRouter(routes),
    provideHttpClient(withInterceptors([authInterceptor])),
    provideClientConfig(),
    provideClientTheme(),
    ...provideAdminTransloco(),
    provideClientLanguage(),
    { provide: ADMIN_AUTH_CONFIG, useValue: { ...defaultAdminAuthConfig, apiBaseUrl } },
    providePrimeNG({
      theme: {
        preset: Aura
      }
    })
  ],
};
