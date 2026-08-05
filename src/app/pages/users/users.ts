import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

export interface User {
  id: number;
  name: string;
  email: string;
  role: string;
  status: 'Active' | 'Pending' | 'Inactive';
  lastActive: string;
}

@Component({
  selector: 'app-users',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './users.html',
  styleUrl: './users.css',
})
export class UsersComponent {
  users: User[] = [
    { id: 1, name: 'Sarah Jenkins', email: 'sarah.j@company.com', role: 'System Admin', status: 'Active', lastActive: 'Just now' },
    { id: 2, name: 'Alex Rivera', email: 'alex.r@company.com', role: 'Product Manager', status: 'Active', lastActive: '5 mins ago' },
    { id: 3, name: 'Michael Chen', email: 'm.chen@company.com', role: 'Lead Developer', status: 'Active', lastActive: '12 mins ago' },
    { id: 4, name: 'Emily Davis', email: 'emily.d@company.com', role: 'UX Designer', status: 'Pending', lastActive: '1 hour ago' },
    { id: 5, name: 'David Miller', email: 'd.miller@company.com', role: 'Editor', status: 'Inactive', lastActive: '2 days ago' }
  ];

  filterQuery = '';
  selectedRole = 'All';
  selectedStatus = 'All';

  // Modal State
  showModal = false;
  editingUser: User | null = null;

  name = '';
  email = '';
  role = 'User';
  status: 'Active' | 'Pending' | 'Inactive' = 'Active';

  get filteredUsers(): User[] {
    return this.users.filter(user => {
      const matchesSearch = 
        user.name.toLowerCase().includes(this.filterQuery.toLowerCase()) ||
        user.email.toLowerCase().includes(this.filterQuery.toLowerCase()) ||
        user.role.toLowerCase().includes(this.filterQuery.toLowerCase());
      
      const matchesRole = this.selectedRole === 'All' || user.role === this.selectedRole;
      const matchesStatus = this.selectedStatus === 'All' || user.status === this.selectedStatus;

      return matchesSearch && matchesRole && matchesStatus;
    });
  }

  openAddModal() {
    this.editingUser = null;
    this.name = '';
    this.email = '';
    this.role = 'User';
    this.status = 'Active';
    this.showModal = true;
  }

  openEditModal(user: User) {
    this.editingUser = user;
    this.name = user.name;
    this.email = user.email;
    this.role = user.role;
    this.status = user.status;
    this.showModal = true;
  }

  closeModal() {
    this.showModal = false;
  }

  saveUser() {
    if (!this.name.trim() || !this.email.trim()) return;

    if (this.editingUser) {
      this.editingUser.name = this.name;
      this.editingUser.email = this.email;
      this.editingUser.role = this.role;
      this.editingUser.status = this.status;
    } else {
      const newUser: User = {
        id: Date.now(),
        name: this.name,
        email: this.email,
        role: this.role,
        status: this.status,
        lastActive: 'Just now'
      };
      this.users.unshift(newUser);
    }
    this.closeModal();
  }

  deleteUser(id: number) {
    if (confirm('Are you sure you want to delete this user?')) {
      this.users = this.users.filter(u => u.id !== id);
    }
  }

  getUserInitials(name: string): string {
    return name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2);
  }
}