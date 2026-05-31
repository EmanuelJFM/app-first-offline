import { ApplicationConfig, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideRouter } from '@angular/router';

import { routes } from './app.routes';
import { InspectionRepositoryPort } from './domain/ports/inspection-repository.port';
import { LocalStorageInspectionAdapter } from './infrastructure/adapters/local-storage-inspection.adapter';
import { InspectionApiPort } from './domain/ports/inspection-api.port';
import { MockInspectionApiAdapter } from './infrastructure/adapters/mock-inspection-api.adapter';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideRouter(routes),
    { provide: InspectionRepositoryPort, useClass: LocalStorageInspectionAdapter },
    { provide: InspectionApiPort, useClass: MockInspectionApiAdapter },
  ],
};

