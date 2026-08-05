import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { LayoutService } from '../../services/layout.service';

export interface NotificationItem {
  id: number;
  title: string;
  message: string;
  time: string;
  type: 'success' | 'warning' | 'error' | 'info';
  icon: string;
  isRead: boolean;
  isImportant?: boolean;
}

@Component({
  selector: 'app-notifications',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './notifications.html',
  styleUrl: './notifications.css',
})
export class Notifications {
  layoutService = inject(LayoutService);

  activeTab: 'All' | 'Unread' | 'Important' = 'All';

  items: NotificationItem[] = [
    { id: 1, title: 'New Enterprise Lead', message: 'Sarah Jenkins registered a new organization account.', time: '2 mins ago', type: 'success', icon: 'person_add', isRead: false },
    { id: 2, title: 'CPU Usage High', message: 'Main API node #4 reached 92% CPU load for over 5 mins.', time: '14 mins ago', type: 'warning', icon: 'warning', isRead: false, isImportant: true },
    { id: 3, title: 'Payment Webhook Failed', message: 'Stripe payment attempt for order #ORD-9479 timed out.', time: '1 hour ago', type: 'error', icon: 'error', isRead: false, isImportant: true },
    { id: 4, title: 'System v2.4 Release', message: 'Automatic deployment completed cleanly without downtime.', time: '3 hours ago', type: 'info', icon: 'system_update', isRead: true },
    { id: 5, title: 'Security Scan Clean', message: 'Daily vulnerability report generated zero critical findings.', time: 'Yesterday', type: 'success', icon: 'verified_user', isRead: true }
  ];

  constructor() {
    this.updateUnreadCount();
  }

  get filteredItems(): NotificationItem[] {
    if (this.activeTab === 'Unread') {
      return this.items.filter(i => !i.isRead);
    }
    if (this.activeTab === 'Important') {
      return this.items.filter(i => i.isImportant);
    }
    return this.items;
  }

  markAsRead(item: NotificationItem) {
    item.isRead = true;
    this.updateUnreadCount();
  }

  markAllAsRead() {
    this.items.forEach(i => i.isRead = true);
    this.updateUnreadCount();
  }

  deleteItem(id: number) {
    this.items = this.items.filter(i => i.id !== id);
    this.updateUnreadCount();
  }

  private updateUnreadCount() {
    const unread = this.items.filter(i => !i.isRead).length;
    this.layoutService.unreadNotificationsCount.set(unread);
  }
}
