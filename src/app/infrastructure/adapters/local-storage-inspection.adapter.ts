import { Injectable } from '@angular/core';
import { Inspection } from '../../domain/models/inspection.model';
import { InspectionRepositoryPort } from '../../domain/ports/inspection-repository.port';

@Injectable({
  providedIn: 'root',
})
export class LocalStorageInspectionAdapter extends InspectionRepositoryPort {
  private readonly STORAGE_KEY = 'field_inspections';

  async getAll(): Promise<Inspection[]> {
    try {
      const data = localStorage.getItem(this.STORAGE_KEY);
      return data ? JSON.parse(data) : [];
    } catch (error) {
      console.error('Error reading from localStorage', error);
      return [];
    }
  }

  async save(inspection: Inspection): Promise<void> {
    try {
      const current = await this.getAll();
      current.push(inspection);
      localStorage.setItem(this.STORAGE_KEY, JSON.stringify(current));
    } catch (error) {
      console.error('Error saving to localStorage', error);
      throw error;
    }
  }

  async update(id: string, updates: Partial<Inspection>): Promise<void> {
    try {
      const current = await this.getAll();
      const index = current.findIndex((item) => item.id === id);
      if (index !== -1) {
        current[index] = { ...current[index], ...updates };
        localStorage.setItem(this.STORAGE_KEY, JSON.stringify(current));
      }
    } catch (error) {
      console.error('Error updating in localStorage', error);
      throw error;
    }
  }
}
