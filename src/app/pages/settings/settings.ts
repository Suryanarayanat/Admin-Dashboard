import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';

@Component({
  selector: 'app-settings',
  standalone: true,
  imports: [
    FormsModule,
    MatSnackBarModule
  ],
  templateUrl: './settings.html',
  styleUrl: './settings.css'
})
export class Settings {

  private snackBar = inject(MatSnackBar);

  settings = {
    username: 'Surya Narayana',
    email: 'surya@example.com',
    notifications: true
  };

  saveSettings(): void {
    this.snackBar.open(
      'Settings saved successfully',
      'Close',
      {
        duration: 2500,
        horizontalPosition: 'right',
        verticalPosition: 'top'
      }
    );
  }
}