import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

interface Task {
  text: string;
  completed: boolean;
}

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './app.html',
  styleUrls: ['./app.css']
})
export class AppComponent implements OnInit {
  title = 'Todo List Angular EIT';
  newTask: string = '';
  tasks: Task[] = [];

  ngOnInit() {
    const saved = localStorage.getItem('eitTasks');
    if (saved) {
      this.tasks = JSON.parse(saved);
    }
  }

  addTask() {
    if (this.newTask.trim()) {
      this.tasks.unshift({
        text: this.newTask.trim(),
        completed: false
      });
      this.newTask = '';
      this.saveTasks();
    }
  }

  toggleTask(index: number) {
    this.tasks[index].completed = !this.tasks[index].completed;
    this.saveTasks();
  }

  deleteTask(index: number) {
    this.tasks.splice(index, 1);
    this.saveTasks();
  }

  get completedCount(): number {
    return this.tasks.filter(task => task.completed).length;
  }

  private saveTasks() {
    localStorage.setItem('eitTasks', JSON.stringify(this.tasks));
  }
}
