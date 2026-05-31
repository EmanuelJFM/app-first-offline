import { ChangeDetectionStrategy, Component, input, output, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Inspection } from '../../../../../domain/models/inspection.model';

@Component({
  selector: 'app-inspection-list',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './inspection-list.component.html',
  styleUrls: ['./inspection-list.component.css'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class InspectionListComponent {
  // Input using Signal-based input
  inspections = input.required<Inspection[]>();

  // Outputs
  edit = output<Inspection>();

  // Detail view modal / enlarged photo view
  activePhotoUrl = signal<string | null>(null);

  onEdit(inspection: Inspection): void {
    this.edit.emit(inspection);
  }

  showPhoto(photoUrl: string): void {
    this.activePhotoUrl.set(photoUrl);
  }

  closePhoto(): void {
    this.activePhotoUrl.set(null);
  }
}
