import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

export interface LogEntry {
  id: number;
  time: string;
  user: string;
  action: string;
  category: 'Login' | 'Actions' | 'Errors';
  ip: string;
  status: 'Success' | 'Updated' | 'Warning' | 'Failed';
  details: string;
}

@Component({
  selector: 'app-logs',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './logs.html',
  styleUrl: './logs.css',
})
export class Logs {
  activeFilter: 'All' | 'Login' | 'Actions' | 'Errors' = 'All';
  searchQuery = '';

  entries: LogEntry[] = [
    { id: 101, time: '10:42 AM', user: 'Saiteja (Admin)', action: 'User Auth Login', category: 'Login', ip: '192.168.1.45', status: 'Success', details: 'Successful 2FA OAuth login via Web UI' },
    { id: 102, time: '10:35 AM', user: 'Sarah Jenkins', action: 'Update Profile Settings', category: 'Actions', ip: '172.16.0.12', status: 'Updated', details: 'Changed notification preference flags' },
    { id: 103, time: '10:15 AM', user: 'System Worker', action: 'Database Index Optimization', category: 'Actions', ip: 'Internal Node', status: 'Success', details: 'Reindexed 14 main tables in 1.2s' },
    { id: 104, time: '09:50 AM', user: 'Alex Rivera', action: 'Delete Inactive User Account', category: 'Actions', ip: '192.168.1.88', status: 'Warning', details: 'Removed user #USR-0042' },
    { id: 105, time: '09:20 AM', user: 'System Monitor', action: 'Stripe Webhook Timeout', category: 'Errors', ip: 'Api Gateway', status: 'Failed', details: 'HTTP 504 Gateway Timeout during checkout processing' }
  ];

  get filteredEntries(): LogEntry[] {
    return this.entries.filter(entry => {
      const matchesCategory = this.activeFilter === 'All' || entry.category === this.activeFilter;
      const matchesQuery = 
        entry.user.toLowerCase().includes(this.searchQuery.toLowerCase()) ||
        entry.action.toLowerCase().includes(this.searchQuery.toLowerCase()) ||
        entry.details.toLowerCase().includes(this.searchQuery.toLowerCase()) ||
        entry.ip.toLowerCase().includes(this.searchQuery.toLowerCase());

      return matchesCategory && matchesQuery;
    });
  }

  clearLogs() {
    if (confirm('Clear log view?')) {
      this.entries = [];
    }
  }
}
