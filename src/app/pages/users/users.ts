import { Component, OnInit, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MatIconModule } from '@angular/material/icon';
import { UserForm, UserFormData } from '../../components/user-form/user-form';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';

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
  imports: [FormsModule, MatIconModule, MatSnackBarModule, UserForm],
  templateUrl: './users.html',
  styleUrl: './users.css',
})
export class Users implements OnInit {
  readonly Math = Math;
  private snackBar = inject(MatSnackBar);
  searchText = '';
  selectedRole = 'All';
  showUserForm = false;
  editingUser: User | null = null;
  currentPage = 1;
  pageSize = 5;
  private readonly STORAGE_KEY = 'users';

  users: User[] = [
    {
      id: 1,
      name: 'Rahul Kumar',
      email: 'rahul@example.com',
      role: 'Admin',
      status: 'Active',
      joinedDate: '12 Jan 2026',
    },
    {
      id: 2,
      name: 'Priya Sharma',
      email: 'priya@example.com',
      role: 'Manager',
      status: 'Active',
      joinedDate: '24 Feb 2026',
    },
    {
      id: 3,
      name: 'Arjun Reddy',
      email: 'arjun@example.com',
      role: 'Customer',
      status: 'Inactive',
      joinedDate: '10 Mar 2026',
    },
    {
      id: 4,
      name: 'Sneha Rao',
      email: 'sneha@example.com',
      role: 'Customer',
      status: 'Active',
      joinedDate: '18 Apr 2026',
    },
    {
      id: 5,
      name: 'Vikram Singh',
      email: 'vikram@example.com',
      role: 'Manager',
      status: 'Active',
      joinedDate: '05 May 2026',
    },
    {
      id: 6,
      name: 'Ananya Patel',
      email: 'ananya@example.com',
      role: 'Customer',
      status: 'Inactive',
      joinedDate: '17 Jun 2026',
    },
  ];

  ngOnInit(): void {
    const savedUsers = localStorage.getItem(this.STORAGE_KEY);

    if (savedUsers) {
      this.users = JSON.parse(savedUsers);
    }
  }

  private saveUsersToStorage(): void {
    localStorage.setItem(this.STORAGE_KEY, JSON.stringify(this.users));
  }

  get filteredUsers(): User[] {
    const search = this.searchText.trim().toLowerCase();

    return this.users.filter((user) => {
      const matchesSearch =
        user.name.toLowerCase().includes(search) || user.email.toLowerCase().includes(search);

      const matchesRole = this.selectedRole === 'All' || user.role === this.selectedRole;

      return matchesSearch && matchesRole;
    });
  }

  get paginatedUsers(): User[] {
    const start = (this.currentPage - 1) * this.pageSize;

    const end = start + this.pageSize;

    return this.filteredUsers.slice(start, end);
  }

  get activeUsersCount(): number {
    return this.users.filter((user) => user.status === 'Active').length;
  }

  get adminUsersCount(): number {
    return this.users.filter((user) => user.role === 'Admin').length;
  }

  get totalPages(): number {
    return Math.ceil(this.filteredUsers.length / this.pageSize);
  }

  goToPage(page: number): void {
  if (page < 1 || page > this.totalPages) {
    return;
  }

  this.currentPage = page;
}

previousPage(): void {
  this.goToPage(this.currentPage - 1);
}

nextPage(): void {
  this.goToPage(this.currentPage + 1);
}

get pageNumbers(): number[] {
  return Array.from(
    { length: this.totalPages },
    (_, index) => index + 1
  );
}

  openUserForm(): void {
    this.editingUser = null;
    this.showUserForm = true;
  }

  closeUserForm(): void {
    this.showUserForm = false;
    this.editingUser = null;
  }

  saveUser(formData: UserFormData): void {
    const isEditing = this.editingUser !== null;

    if (this.editingUser) {
      const editingUserId = this.editingUser.id;

      this.users = this.users.map((user) =>
        user.id === editingUserId
          ? {
              ...user,
              ...formData,
            }
          : user,
      );
    } else {
      const nextId = this.users.length > 0 ? Math.max(...this.users.map((user) => user.id)) + 1 : 1;

      const newUser: User = {
        id: nextId,
        joinedDate: new Date().toLocaleDateString('en-IN', {
          day: '2-digit',
          month: 'short',
          year: 'numeric',
        }),
        ...formData,
      };

      this.users = [newUser, ...this.users];
    }

    this.saveUsersToStorage();

    this.closeUserForm();

    this.showMessage(isEditing ? '✅ User updated successfully' : '✅ User added successfully');
  }

  editUser(user: User): void {
    this.editingUser = { ...user };
    this.showUserForm = true;
  }

  deleteUser(userId: number): void {
    const shouldDelete = confirm('Are you sure you want to delete this user?');

    if (!shouldDelete) {
      return;
    }

    this.users = this.users.filter((user) => user.id !== userId);

    this.saveUsersToStorage();
    this.showMessage('User deleted successfully');
  }

  private showMessage(message: string): void {
    this.snackBar.open(message, 'Close', {
      duration: 3000,
      horizontalPosition: 'right',
      verticalPosition: 'top',
    });
  }
}
