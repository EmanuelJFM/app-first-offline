import { Inspection } from '../models/inspection.model';

export abstract class InspectionApiPort {
  abstract syncInspection(inspection: Inspection): Promise<void>;
}

