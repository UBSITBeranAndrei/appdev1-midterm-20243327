import { Injectable, signal } from '@angular/core';
import { Task } from '../models/task.model';

@Injectable({ providedIn: 'root' })
export class TaskService {
  private tasks = signal<Task[]>([
    {
      id: 1,
      title: 'Buy groceries',
      description: 'Milk, eggs, bread, and coffee.',
      dueDate: '2026-03-30',
      status: 'Pending',
      priority: 'Low',
      createdAt: '2026-03-25'
    },
    {
      id: 2,
      title: 'Submit midterm project',
      description: 'Push Angular TaskFlow app to GitHub and deploy.',
      dueDate: '2026-03-27',
      status: 'In Progress',
      priority: 'High',
      createdAt: '2026-03-20'
    },
    {
      id: 3,
      title: 'Study for finals',
      description: 'Review all topics from Unit 1 to Unit 4.',
      dueDate: '2026-04-10',
      status: 'Completed',
      priority: 'Medium',
      createdAt: '2026-03-18'
    }
  ]);

  getTasks() {
    return this.tasks;
  }

  getTaskById(id: number): Task | undefined {
    return this.tasks().find(t => t.id === id);
  }

  addTask(task: Omit<Task, 'id' | 'createdAt'>) {
    const newTask: Task = {
      ...task,
      id: Date.now(),
      createdAt: new Date().toISOString().split('T')[0]
    };
    this.tasks.update(tasks => [...tasks, newTask]);
  }

  updateTask(updated: Task) {
    this.tasks.update(tasks =>
      tasks.map(t => t.id === updated.id ? updated : t)
    );
  }

  deleteTask(id: number) {
    this.tasks.update(tasks => tasks.filter(t => t.id !== id));
  }

  toggleStatus(id: number) {
    this.tasks.update(tasks =>
      tasks.map(t => {
        if (t.id !== id) return t;
        const next: Task['status'] =
          t.status === 'Pending' ? 'In Progress' :
          t.status === 'In Progress' ? 'Completed' : 'Pending';
        return { ...t, status: next };
      })
    );
  }
}