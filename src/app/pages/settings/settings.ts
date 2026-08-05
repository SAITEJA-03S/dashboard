import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { LayoutService } from '../../services/layout.service';

@Component({
  selector: 'app-settings',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './settings.html',
  styleUrl: './settings.css',
})
export class Settings {
  layoutService = inject(LayoutService);

  activeTab: 'Profile' | 'Security' | 'Preferences' = 'Profile';
  saveMessage = '';

  // Form Fields
  adminName = 'Saiteja';
  adminEmail = 'saiteja@company.com';
  adminRole = 'Administrator';
  
  newPassword = '';
  confirmPassword = '';
  twoFactorEnabled = true;
  emailNotifications = true;
  selectedLanguage = 'English';
  selectedTimezone = '(UTC+05:30) Asia/Kolkata';

  toggleDarkMode(event: Event) {
    const isChecked = (event.target as HTMLInputElement).checked;
    this.layoutService.setDarkMode(isChecked);
  }

  saveChanges() {
    this.saveMessage = 'Settings saved successfully!';
    setTimeout(() => this.saveMessage = '', 3000);
  }
}
