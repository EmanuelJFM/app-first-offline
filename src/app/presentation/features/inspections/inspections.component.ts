import { ChangeDetectionStrategy, Component, OnInit, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { InspectionState } from '../../../application/state/inspection.state';
import { NetworkState } from '../../../application/state/network.state';
import { SyncService } from '../../../application/services/sync.service';
import { InspectionApiPort } from '../../../domain/ports/inspection-api.port';
import { MockInspectionApiAdapter } from '../../../infrastructure/adapters/mock-inspection-api.adapter';
import { Inspection } from '../../../domain/models/inspection.model';
import { InspectionFormComponent } from './components/inspection-form/inspection-form.component';
import { InspectionListComponent } from './components/inspection-list/inspection-list.component';

@Component({
  selector: 'app-inspections',
  standalone: true,
  imports: [CommonModule, InspectionFormComponent, InspectionListComponent],
  templateUrl: './inspections.component.html',
  styleUrls: ['./inspections.component.css'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class InspectionsComponent implements OnInit {
  // Services Injection
  public readonly inspectionState = inject(InspectionState);
  public readonly networkState = inject(NetworkState);
  public readonly syncService = inject(SyncService);
  private readonly apiPort = inject(InspectionApiPort); // Used to toggle simulated errors

  // UI Local State
  showForm = signal<boolean>(false);
  selectedInspection = signal<Inspection | null>(null);
  simulateApiError = signal<boolean>(false);

  ngOnInit(): void {
    // Load initial inspections from storage
    this.inspectionState.loadInspections();
    
    // Sync UI signal with Mock API state if it is our mock adapter
    if (this.apiPort instanceof MockInspectionApiAdapter) {
      this.simulateApiError.set(this.apiPort.getSimulateError());
    }
  }

  openCreateForm(): void {
    this.selectedInspection.set(null);
    this.showForm.set(true);
  }

  onEdit(inspection: Inspection): void {
    this.selectedInspection.set(inspection);
    this.showForm.set(true);
  }

  onCancelForm(): void {
    this.selectedInspection.set(null);
    this.showForm.set(false);
  }

  async onSaveInspection(data: {
    title: string;
    date: string;
    observation: string;
    photos: string[];
  }): Promise<void> {
    const toEdit = this.selectedInspection();

    if (toEdit) {
      // Edit Observation only
      await this.inspectionState.updateObservation(toEdit.id, data.observation);
    } else {
      // Create new Inspection
      await this.inspectionState.createInspection(
        data.title,
        data.date,
        data.observation,
        data.photos.length > 0 ? data.photos : undefined
      );
    }

    this.showForm.set(false);
    this.selectedInspection.set(null);

    // Trigger sync in background if online
    if (this.networkState.isOnline()) {
      this.syncService.syncPendingInspections();
    }
  }

  toggleSimulateApiError(): void {
    if (this.apiPort instanceof MockInspectionApiAdapter) {
      const newValue = !this.simulateApiError();
      this.apiPort.setSimulateError(newValue);
      this.simulateApiError.set(newValue);
    }
  }

  async triggerManualSync(): Promise<void> {
    await this.syncService.syncPendingInspections();
  }
}
