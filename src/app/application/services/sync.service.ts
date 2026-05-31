import { Injectable, inject, effect, signal } from '@angular/core';
import { NetworkState } from '../state/network.state';
import { InspectionState } from '../state/inspection.state';
import { InspectionApiPort } from '../../domain/ports/inspection-api.port';

@Injectable({
  providedIn: 'root',
})
export class SyncService {
  private readonly networkState = inject(NetworkState);
  private readonly inspectionState = inject(InspectionState);
  private readonly api = inject(InspectionApiPort);

  private readonly _isSyncing = signal<boolean>(false);
  public readonly isSyncing = this._isSyncing.asReadonly();

  constructor() {
    // Automatically trigger synchronization when network state becomes online
    effect(() => {
      const online = this.networkState.isOnline();
      if (online) {
        console.log('Network is online. Triggering automatic background sync...');
        this.syncPendingInspections();
      }
    });
  }

  async syncPendingInspections(): Promise<void> {
    // Guard to prevent concurrent sync operations
    if (this._isSyncing() || !this.networkState.isOnline()) {
      return;
    }

    const pendingList = this.inspectionState.inspections().filter(
      (inspection) => inspection.syncStatus === 'Pending'
    );

    if (pendingList.length === 0) {
      return;
    }

    this._isSyncing.set(true);
    console.log(`Starting sync for ${pendingList.length} pending inspections.`);

    try {
      // Sync each inspection sequentially
      for (const inspection of pendingList) {
        try {
          await this.api.syncInspection(inspection);
          await this.inspectionState.markAsSynced(inspection.id);
        } catch (error) {
          console.error(`Failed to sync inspection ID ${inspection.id}:`, error);
          // Continue syncing other items or halt?
          // Since there is no exponential backoff requirement and we want to process what we can, we continue, 
          // but we could also halt. Let's continue so that transient errors on one item don't block others.
        }
      }
    } finally {
      this._isSyncing.set(false);
      console.log('Synchronization process finished.');
    }
  }
}
