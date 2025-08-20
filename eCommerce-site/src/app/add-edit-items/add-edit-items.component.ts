import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Output } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';

@Component({
  selector: 'app-add-edit-items',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './add-edit-items.component.html',
  styleUrl: './add-edit-items.component.scss'
})
export class AddEditItemsComponent {
  isOpen = false;
  roleForm: FormGroup;
  selectedFile?: File;

  @Output() roleAdded = new EventEmitter<{ roleName: string, file?: File }>();

  constructor(private fb: FormBuilder) {
    this.roleForm = this.fb.group({
      roleName: ['', Validators.required],
      file: [null]
    });
  }

  open() {
    this.isOpen = true;
    this.roleForm.reset();
    this.selectedFile = undefined;
  }

  close() {
    this.isOpen = false;
  }
  onFileSelected(event: Event) {
    const input = event.target as HTMLInputElement;
    if (input.files && input.files.length > 0) {
      this.selectedFile = input.files[0];
      this.roleForm.patchValue({ file: this.selectedFile });
    }
  }

  submit() {
    if (this.roleForm.valid) {
      const roleName = this.roleForm.value.roleName;
      this.roleAdded.emit({ roleName, file: this.selectedFile });
      this.close();
    }
  }
}
