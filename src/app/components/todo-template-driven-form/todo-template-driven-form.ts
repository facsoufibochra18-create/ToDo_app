import { Component, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Todo } from '../../interfaces/todo';
import { TodoService } from '../../services/todo.service';

@Component({
  selector: 'app-todo-template-driven-form',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './todo-template-driven-form.html',
  styleUrls: ['./todo-template-driven-form.css']
})
export class TodoTemplateDrivenFormComponent {
  @Output() close = new EventEmitter<void>();
  @Output() todoAdded = new EventEmitter<Todo>();

  newTodo = {
    name: '',
    description: '',
    end_date: ''
  };

  constructor(private todoService: TodoService) {}

  closeModal() {
    this.close.emit();
  }

  onSubmit(form: any) {
    if (form.valid) {
      const todoToAdd: Todo = {
        todoId: 0, // Le backend va générer un ID
        name: this.newTodo.name,
        description: this.newTodo.description,
        creation_date: new Date(),
        end_date: new Date(this.newTodo.end_date),
        done: false
      };

      this.todoService.addTodo(todoToAdd).subscribe({
        next: (todo) => {
          // IMPORTANT: Émettre l'événement
          this.todoAdded.emit(todo);
          this.resetForm();
          this.closeModal();
        },
        error: (error) => {
          console.error('Error adding todo:', error);
          alert('Error adding todo. Please try again.');
        }
      });
    }
  }

  resetForm() {
    this.newTodo = {
      name: '',
      description: '',
      end_date: ''
    };
  }
}