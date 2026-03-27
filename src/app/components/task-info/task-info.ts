import { Component, inject, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { TaskService } from '../../services/task';
import { Task } from '../../models/task.model';

@Component({
  selector: 'app-task-info',
  standalone: true,
  imports: [],
  templateUrl: './task-info.html',
  styleUrl: './task-info.css'
})
export class TaskInfo implements OnInit {
  route = inject(ActivatedRoute);
  taskService = inject(TaskService);
  task: Task | undefined;

  ngOnInit() {
    const id = Number(this.route.parent!.snapshot.paramMap.get('id'));
    this.task = this.taskService.getTaskById(id);
  }
}