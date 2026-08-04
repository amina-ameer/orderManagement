import { ApplicationConfig, importProvidersFrom, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideRouter } from '@angular/router';
import { routes } from './app.routes';
import { provideHttpClient } from '@angular/common/http';
import { MockDataService } from './core/services/mock-data.service';
import { HttpClientInMemoryWebApiModule } from 'angular-in-memory-web-api';


export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideRouter(routes),
    provideHttpClient(),
    importProvidersFrom(
      HttpClientInMemoryWebApiModule.forRoot(MockDataService, { 
        delay: 600,            // Simulated latency overhead
        dataEncapsulation: false // Returns raw objects directly without an outer { data: ... } wrapper
      })
    )
  ]
};
