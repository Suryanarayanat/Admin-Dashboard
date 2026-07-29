import { Component, EventEmitter, Input, Output, OnChanges, SimpleChanges } from '@angular/core';

import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';

export interface UserFormData {
  name: string;
  email: string;
  role: 'Admin' | 'Manager' | 'Customer';
  status: 'Active' | 'Inactive';
}

@Component({
  selector: 'app-user-form',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './user-form.html',
  styleUrl: './user-form.css',
})
export class UserForm implements OnChanges {
  @Input() userData: UserFormData | null = null;

  @Output() userSaved = new EventEmitter<UserFormData>();
  @Output() formClosed = new EventEmitter<void>();

  userForm: FormGroup;

  constructor(private fb: FormBuilder) {
    this.userForm = this.fb.group({
      name: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      role: ['Customer', Validators.required],
      status: ['Active', Validators.required],
    });
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['userData']) {
      if (this.userData) {
        this.userForm.patchValue({
          name: this.userData.name,
          email: this.userData.email,
          role: this.userData.role,
          status: this.userData.status,
        });
      } else {
        this.userForm.reset({
          name: '',
          email: '',
          role: 'Customer',
          status: 'Active',
        });
      }
    }
  }

  saveUser(): void {
    if (this.userForm.invalid) {
      this.userForm.markAllAsTouched();
      return;
    }

    const formData = this.userForm.getRawValue() as UserFormData;

    this.userSaved.emit(formData);
  }

  cancel(): void {
    this.formClosed.emit();
  }
}
