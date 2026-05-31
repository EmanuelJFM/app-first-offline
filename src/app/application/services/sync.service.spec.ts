import { TestBed } from '@angular/core/testing';
import { signal, WritableSignal } from '@angular/core';
import { SyncService } from './sync.service';
import { NetworkState } from '../state/network.state';
import { InspectionState } from '../state/inspection.state';
import { InspectionApiPort } from '../../domain/ports/inspection-api.port';
import { Inspection } from '../../domain/models/inspection.model';
import { vi, describe, beforeEach, it, expect } from 'vitest';

describe('SyncService', () => {
  let service: SyncService;
  let mockNetworkState: { isOnline: WritableSignal<boolean> };
  let mockInspectionState: {
    inspections: WritableSignal<Inspection[]>;
    markAsSynced: ReturnType<typeof vi.fn>;
  };
  let mockApi: { syncInspection: ReturnType<typeof vi.fn> };

  beforeEach(() => {
    mockNetworkState = {
      isOnline: signal(true),
    };

    mockInspectionState = {
      inspections: signal<Inspection[]>([]),
      markAsSynced: vi.fn().mockImplementation(() => Promise.resolve()),
    };

    mockApi = {
      syncInspection: vi.fn().mockImplementation(() => Promise.resolve()),
    };

    TestBed.configureTestingModule({
      providers: [
        SyncService,
        { provide: NetworkState, useValue: mockNetworkState },
        { provide: InspectionState, useValue: mockInspectionState },
        { provide: InspectionApiPort, useValue: mockApi },
      ],
    });

    service = TestBed.inject(SyncService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should sync pending inspections successfully', async () => {
    // Arrange: Create a pending inspection
    const pendingInspection: Inspection = {
      id: '1',
      title: 'Test Pending',
      date: '2026-05-31',
      observation: 'Needs review',
      syncStatus: 'Pending',
    };
    mockInspectionState.inspections.set([pendingInspection]);

    // Act: Run sync
    await service.syncPendingInspections();

    // Assert: It should call the API and mark it as synced
    expect(mockApi.syncInspection).toHaveBeenCalledWith(pendingInspection);
    expect(mockInspectionState.markAsSynced).toHaveBeenCalledWith('1');
  });

  it('should not sync already synced inspections', async () => {
    // Arrange: Create a synced inspection
    const syncedInspection: Inspection = {
      id: '2',
      title: 'Test Synced',
      date: '2026-05-31',
      observation: 'Done',
      syncStatus: 'Synced',
    };
    mockInspectionState.inspections.set([syncedInspection]);

    // Act: Run sync
    await service.syncPendingInspections();

    // Assert: It should not call the API or mark as synced
    expect(mockApi.syncInspection).not.toHaveBeenCalled();
    expect(mockInspectionState.markAsSynced).not.toHaveBeenCalled();
  });

  it('should keep inspection as pending if API sync fails', async () => {
    // Arrange: Create a pending inspection and mock API failure
    const pendingInspection: Inspection = {
      id: '3',
      title: 'Test Fail',
      date: '2026-05-31',
      observation: 'Errors out',
      syncStatus: 'Pending',
    };
    mockInspectionState.inspections.set([pendingInspection]);
    mockApi.syncInspection.mockRejectedValueOnce(new Error('Network failure'));

    // Act: Run sync
    await service.syncPendingInspections();

    // Assert: API is called, but markAsSynced is NOT called
    expect(mockApi.syncInspection).toHaveBeenCalledWith(pendingInspection);
    expect(mockInspectionState.markAsSynced).not.toHaveBeenCalled();
  });

  it('should not sync if offline', async () => {
    // Arrange: Create pending inspection, set network to offline
    const pendingInspection: Inspection = {
      id: '4',
      title: 'Offline Test',
      date: '2026-05-31',
      observation: 'Won\'t sync',
      syncStatus: 'Pending',
    };
    mockInspectionState.inspections.set([pendingInspection]);
    mockNetworkState.isOnline.set(false);

    // Act: Run sync
    await service.syncPendingInspections();

    // Assert: No API calls because offline
    expect(mockApi.syncInspection).not.toHaveBeenCalled();
    expect(mockInspectionState.markAsSynced).not.toHaveBeenCalled();
  });
});
