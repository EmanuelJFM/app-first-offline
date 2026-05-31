import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./presentation/features/inspections/inspections.component').then(
        (m) => m.InspectionsComponent
      ),
  },
];

