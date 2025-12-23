import { Component, Input, Output, EventEmitter, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Todo } from '../../interfaces/todo';
import { TodoService } from '../../services/todo.service';

@Component({
  selector: 'app-update-todo',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './update-todo.html',
  styleUrls: ['./update-todo.css']
})
export class UpdateTodoComponent implements OnInit {
  @Input() todo!: Todo;
  @Output() close = new EventEmitter<void>();
  @Output() todoUpdated = new EventEmitter<Todo>();

  updatedTodo: any = {};

  constructor(private todoService: TodoService) {}

  ngOnInit() {
    this.updatedTodo = {
      name: this.todo.name,
      description: this.todo.description,
      end_date: this.formatDate(this.todo.end_date),
      done: this.todo.done
    };
  }

  closeModal() {
    this.close.emit();
  }

  onSubmit(form: any) {
    if (form.valid) {
      const todoToUpdate: Todo = {
        ...this.todo,
        name: this.updatedTodo.name,
        description: this.updatedTodo.description,
        end_date: new Date(this.updatedTodo.end_date),
        done: this.updatedTodo.done
      };

      this.todoService.updateTodo(this.todo.todoId!, todoToUpdate).subscribe({
        next: (todo) => {
          // IMPORTANT: Émettre l'événement
          this.todoUpdated.emit(todo);
          this.closeModal();
        },
        error: (error) => {
          console.error('Error updating todo:', error);
          alert('Error updating todo. Please try again.');
        }
      });
    }
  }

  private formatDate(date: Date): string {
    const d = new Date(date);
    let month = '' + (d.getMonth() + 1);
    let day = '' + d.getDate();
    const year = d.getFullYear();

    if (month.length < 2) month = '0' + month;
    if (day.length < 2) day = '0' + day;

    return [year, month, day].join('-');
  }
}