import { Injectable, signal, Signal, inject } from '@angular/core';
import { Inspection } from '../../domain/models/inspection.model';
import { InspectionRepositoryPort } from '../../domain/ports/inspection-repository.port';

@Injectable({
  providedIn: 'root',
})
export class InspectionState {
  private readonly repository = inject(InspectionRepositoryPort);

  private readonly _inspections = signal<Inspection[]>([]);
  public readonly inspections: Signal<Inspection[]> = this._inspections.asReadonly();

  async loadInspections(): Promise<void> {
    const list = await this.repository.getAll();
    this._inspections.set(list);
  }

  async createInspection(title: string, date: string, observation: string, photos?: string[]): Promise<Inspection> {
    const newInspection: Inspection = {
      id: this.generateUuid(),
      title,
      date,
      observation,
      syncStatus: 'Pending',
      photos,
    };

    await this.repository.save(newInspection);
    // Reload state in memory
    await this.loadInspections();
    return newInspection;
  }

  async updateObservation(id: string, observation: string): Promise<void> {
    // Update locally. Changing observation makes the sync status 'Pending' because it needs to sync new updates.
    await this.repository.update(id, { observation, syncStatus: 'Pending' });
    await this.loadInspections();
  }

  async markAsSynced(id: string): Promise<void> {
    await this.repository.update(id, { syncStatus: 'Synced' });
    await this.loadInspections();
  }

  private generateUuid(): string {
    if (typeof window !== 'undefined' && window.crypto && window.crypto.randomUUID) {
      return window.crypto.randomUUID();
    }
    // Fallback simple UUID generator
    return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, (c) => {
      const r = (Math.random() * 16) | 0;
      const v = c === 'x' ? r : (r & 0x3) | 0x8;
      return v.toString(16);
    });
  }
}
