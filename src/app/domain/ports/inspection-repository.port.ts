import { Inspection } from '../models/inspection.model';

export abstract class InspectionRepositoryPort {
  abstract getAll(): Promise<Inspection[]>;
  abstract save(inspection: Inspection): Promise<void>;
  abstract update(id: string, updates: Partial<Inspection>): Promise<void>;
}

