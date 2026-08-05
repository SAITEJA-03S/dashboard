import { Injectable, signal } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class LayoutService {
  // Sidebar collapsed or mobile drawer open state
  isSidebarOpen = signal<boolean>(false);
  
  // Theme state: 'light' | 'dark'
  isDarkMode = signal<boolean>(false);

  // Global Search state
  searchQuery = signal<string>('');

  // Unread notification count
  unreadNotificationsCount = signal<number>(3);

  constructor() {
    // Check saved theme preference or system dark mode
    if (typeof window !== 'undefined' && window.localStorage) {
      const savedTheme = localStorage.getItem('theme');
      if (savedTheme === 'dark' || (!savedTheme && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
        this.setDarkMode(true);
      } else {
        this.setDarkMode(false);
      }
    }
  }

  toggleSidebar() {
    this.isSidebarOpen.update(val => !val);
  }

  closeSidebar() {
    this.isSidebarOpen.set(false);
  }

  toggleTheme() {
    this.setDarkMode(!this.isDarkMode());
  }

  setDarkMode(isDark: boolean) {
    this.isDarkMode.set(isDark);
    if (typeof document !== 'undefined') {
      if (isDark) {
        document.documentElement.setAttribute('data-theme', 'dark');
        if (typeof window !== 'undefined') localStorage.setItem('theme', 'dark');
      } else {
        document.documentElement.setAttribute('data-theme', 'light');
        if (typeof window !== 'undefined') localStorage.setItem('theme', 'light');
      }
    }
  }
}
