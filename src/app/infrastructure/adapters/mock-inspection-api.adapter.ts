import { Injectable } from '@angular/core';
import { Inspection } from '../../domain/models/inspection.model';
import { InspectionApiPort } from '../../domain/ports/inspection-api.port';

@Injectable({
  providedIn: 'root',
})
export class MockInspectionApiAdapter extends InspectionApiPort {
  // Flag to simulate API/Network errors
  private simulateError = false;

  setSimulateError(value: boolean): void {
    this.simulateError = value;
  }

  getSimulateError(): boolean {
    return this.simulateError;
  }

  async syncInspection(inspection: Inspection): Promise<void> {
    return new Promise<void>((resolve, reject) => {
      setTimeout(() => {
        if (this.simulateError) {
          reject(new Error('API Sync failed: Network/Server error simulated'));
        } else {
          console.log(`Successfully synced inspection: ${inspection.title} (ID: ${inspection.id})`);
          resolve();
        }
      }, 1500); // 1.5s simulated network delay
    });
  }
}
