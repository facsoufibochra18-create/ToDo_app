import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Todo } from '../../interfaces/todo';
import { TodoService } from '../../services/todo.service';

@Component({
  selector: 'app-todo-detail',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './todo-detail.html',
  styleUrls: ['./todo-detail.css']
})
export class TodoDetailComponent {
  @Input() todo!: Todo;
  @Output() close = new EventEmitter<void>();
  @Output() todoUpdated = new EventEmitter<Todo>();

  constructor(private todoService: TodoService) {}

  closeModal() {
    this.close.emit();
  }

  toggleDone() {
    const updatedTodo = {
      ...this.todo,
      done: !this.todo.done
    };

    this.todoService.updateTodo(this.todo.todoId!, updatedTodo).subscribe({
      next: (todo) => {
        // IMPORTANT: Émettre l'événement avec le todo mis à jour
        this.todoUpdated.emit(todo);
      },
      error: (error) => {
        console.error('Error updating todo:', error);
        alert('Error updating todo. Please try again.');
      }
    });
  }

  getStatusClass() {
    return this.todo.done ? 'text-success' : 'text-danger';
  }

  getStatusText() {
    return this.todo.done ? 'Completed' : 'Pending';
  }
}