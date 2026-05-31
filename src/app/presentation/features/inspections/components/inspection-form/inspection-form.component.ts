import { ChangeDetectionStrategy, Component, input, output, effect, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Inspection } from '../../../../../domain/models/inspection.model';

@Component({
  selector: 'app-inspection-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './inspection-form.component.html',
  styleUrls: ['./inspection-form.component.css'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class InspectionFormComponent {
  // Inputs
  inspectionToEdit = input<Inspection | null>(null);

  // Outputs
  save = output<{ title: string; date: string; observation: string; photos: string[] }>();
  cancel = output<void>();

  // Local state
  inspectionForm: FormGroup;
  uploadedPhotos = signal<string[]>([]);

  constructor(private fb: FormBuilder) {
    this.inspectionForm = this.fb.group({
      title: ['', Validators.required],
      date: ['', Validators.required],
      observation: ['', Validators.required],
    });

    // React to changes in the inspection to edit
    effect(() => {
      const toEdit = this.inspectionToEdit();
      if (toEdit) {
        this.inspectionForm.patchValue({
          title: toEdit.title,
          date: toEdit.date,
          observation: toEdit.observation,
        });
        // Only observation is editable, disable title and date
        this.inspectionForm.get('title')?.disable();
        this.inspectionForm.get('date')?.disable();
        this.uploadedPhotos.set(toEdit.photos || []);
      } else {
        this.inspectionForm.reset({
          title: '',
          date: new Date().toISOString().substring(0, 10), // Default to today
          observation: '',
        });
        this.inspectionForm.get('title')?.enable();
        this.inspectionForm.get('date')?.enable();
        this.uploadedPhotos.set([]);
      }
    });
  }

  onFileSelected(event: Event): void {
    const input = event.target as HTMLInputElement;
    if (!input.files || input.files.length === 0) {
      return;
    }

    const files = Array.from(input.files);
    
    files.forEach((file) => {
      const reader = new FileReader();
      reader.onload = (e) => {
        const base64String = e.target?.result as string;
        if (base64String) {
          this.uploadedPhotos.update((prev) => [...prev, base64String]);
        }
      };
      reader.readAsDataURL(file);
    });

    // Reset the input value so the user can select the same file again if they want
    input.value = '';
  }

  removePhoto(index: number): void {
    this.uploadedPhotos.update((prev) => prev.filter((_, i) => i !== index));
  }

  onSubmit(): void {
    if (this.inspectionForm.invalid) {
      this.inspectionForm.markAllAsTouched();
      return;
    }

    // Get raw values because title/date might be disabled (which excludes them from .value)
    const rawValues = this.inspectionForm.getRawValue();

    this.save.emit({
      title: rawValues.title,
      date: rawValues.date,
      observation: rawValues.observation,
      photos: this.uploadedPhotos(),
    });
  }

  onCancel(): void {
    this.cancel.emit();
  }
}
