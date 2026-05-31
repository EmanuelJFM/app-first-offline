export type SyncStatus = 'Synced' | 'Pending';

export interface Inspection {
  id: string;
  title: string;
  date: string;
  observation: string;
  syncStatus: SyncStatus;
  photos?: string[];
}
