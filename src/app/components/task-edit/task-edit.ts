import { Component, inject, OnInit } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { TaskService } from '../../services/task';
import { Task } from '../../models/task.model';

@Component({
  selector: 'app-task-edit',
  standalone: true,
  imports: [FormsModule, RouterLink],
  templateUrl: './task-edit.html',
  styleUrl: './task-edit.css'
})
export class TaskEdit implements OnInit {
  route = inject(ActivatedRoute);
  router = inject(Router);
  taskService = inject(TaskService);
  task: Task | undefined;

  ngOnInit() {
    const id = Number(this.route.parent!.snapshot.paramMap.get('id'));
    this.task = { ...this.taskService.getTaskById(id)! };
  }

  submit() {
    if (this.task) {
      this.taskService.updateTask(this.task);
      this.router.navigate(['/tasks', this.task.id, 'info']);
    }
  }
}