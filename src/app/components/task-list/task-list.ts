import { Component, inject, computed } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TaskService } from '../../services/task';

@Component({
  selector: 'app-task-list',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './task-list.html',
  styleUrl: './task-list.css'
})
export class TaskList {
  taskService = inject(TaskService);
  tasks = this.taskService.getTasks();

  total = computed(() => this.tasks().length);
  pending = computed(() => this.tasks().filter(t => t.status === 'Pending').length);
  inProgress = computed(() => this.tasks().filter(t => t.status === 'In Progress').length);
  completed = computed(() => this.tasks().filter(t => t.status === 'Completed').length);

  delete(id: number) {
    if (confirm('Are you sure you want to delete this task?')) {
      this.taskService.deleteTask(id);
    }
  }

  toggle(id: number) {
    this.taskService.toggleStatus(id);
  }

  getBadgeClass(status: string): string {
    switch (status) {
      case 'Pending': return 'badge bg-warning text-dark';
      case 'In Progress': return 'badge bg-primary';
      case 'Completed': return 'badge bg-success';
      default: return 'badge bg-secondary';
    }
  }

  getPriorityBadge(priority: string): string {
    switch (priority) {
      case 'High': return 'badge bg-danger';
      case 'Medium': return 'badge bg-info text-dark';
      case 'Low': return 'badge bg-secondary';
      default: return 'badge bg-secondary';
    }
  }
}