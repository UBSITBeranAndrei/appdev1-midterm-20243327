import { Component, inject } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { TaskService } from '../../services/task';

@Component({
  selector: 'app-task-add',
  standalone: true,
  imports: [FormsModule, RouterLink],
  templateUrl: './task-add.html',
  styleUrl: './task-add.css'
})
export class TaskAdd {
  router = inject(Router);
  taskService = inject(TaskService);

  task = {
    title: '',
    description: '',
    dueDate: '',
    status: 'Pending' as 'Pending' | 'In Progress' | 'Completed',
    priority: 'Low' as 'Low' | 'Medium' | 'High'
  };

  showAlert = false;

  submit() {
    if (!this.task.title || !this.task.description || !this.task.dueDate) {
      this.showAlert = true;
      return;
    }
    this.taskService.addTask(this.task);
    this.router.navigate(['/tasks']);
  }
}