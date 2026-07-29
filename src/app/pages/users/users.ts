import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MatIconModule } from '@angular/material/icon';

interface User {
  id: number;
  name: string;
  email: string;
  role: 'Admin' | 'Manager' | 'Customer';
  status: 'Active' | 'Inactive';
  joinedDate: string;
}

@Component({
  selector: 'app-users',
  imports: [FormsModule, MatIconModule],
  templateUrl: './users.html',
  styleUrl: './users.css'
})
export class Users {
  searchText = '';
  selectedRole = 'All';

  users: User[] = [
    {
      id: 1,
      name: 'Rahul Kumar',
      email: 'rahul@example.com',
      role: 'Admin',
      status: 'Active',
      joinedDate: '12 Jan 2026'
    },
    {
      id: 2,
      name: 'Priya Sharma',
      email: 'priya@example.com',
      role: 'Manager',
      status: 'Active',
      joinedDate: '24 Feb 2026'
    },
    {
      id: 3,
      name: 'Arjun Reddy',
      email: 'arjun@example.com',
      role: 'Customer',
      status: 'Inactive',
      joinedDate: '10 Mar 2026'
    },
    {
      id: 4,
      name: 'Sneha Rao',
      email: 'sneha@example.com',
      role: 'Customer',
      status: 'Active',
      joinedDate: '18 Apr 2026'
    },
    {
      id: 5,
      name: 'Vikram Singh',
      email: 'vikram@example.com',
      role: 'Manager',
      status: 'Active',
      joinedDate: '05 May 2026'
    },
    {
      id: 6,
      name: 'Ananya Patel',
      email: 'ananya@example.com',
      role: 'Customer',
      status: 'Inactive',
      joinedDate: '17 Jun 2026'
    }
  ];

  get filteredUsers(): User[] {
    const search = this.searchText.trim().toLowerCase();

    return this.users.filter((user) => {
      const matchesSearch =
        user.name.toLowerCase().includes(search) ||
        user.email.toLowerCase().includes(search);

      const matchesRole =
        this.selectedRole === 'All' ||
        user.role === this.selectedRole;

      return matchesSearch && matchesRole;
    });
  }

  deleteUser(userId: number): void {
    const shouldDelete = confirm(
      'Are you sure you want to delete this user?'
    );

    if (!shouldDelete) {
      return;
    }

    this.users = this.users.filter((user) => user.id !== userId);
  }

  editUser(user: User): void {
    console.log('Edit user:', user);
  }
}