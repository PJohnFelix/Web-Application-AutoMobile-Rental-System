import { Component, OnInit } from '@angular/core';
import { UserService } from '../user.service';

@Component({
  selector: 'app-view-user',
  standalone: false,
  templateUrl: './view-user.component.html',
  styleUrls: ['./view-user.component.css']
})
export class ViewUserComponent implements OnInit {
  users: any[] = [];

  constructor(private userService: UserService) {}

  ngOnInit(): void {
    this.loadUsers();
  }

  loadUsers(): void {
    this.userService.getAllUsers().subscribe({
      next: (data: any[]) => {
        console.log('✅ Fetched users:', data);
        this.users = data;
      },
      error: (err) => {
        console.error('❌ Error fetching users:', err);
      }
    });
  }

  deleteUser(email: string): void {
    if (confirm(`Are you sure you want to delete the user with email: ${email}?`)) {
      this.userService.deleteUser(email).subscribe({
        next: () => {
          console.log(`🗑️ Deleted user: ${email}`);
          this.loadUsers(); // Refresh user list
        },
        error: (err) => {
          console.error('❌ Error deleting user:', err);
        }
      });
    }
  }

  editUser(user: any): void {
    // Placeholder for editing logic (e.g., navigating to edit form)
    alert(`Edit functionality is not implemented yet for ${user.username}`);
  }
}
