import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Todo } from '../../interfaces/todo';
import { TodoService } from '../../services/todo.service';
import { TodoPipe } from '../../pipes/todo.pipe';
import { TodoDirective } from '../../directives/todo.directive';
import { TodoDetailComponent } from '../todo-detail/todo-detail';
import { UpdateTodoComponent } from '../update-todo/update-todo';
import { TodoTemplateDrivenFormComponent } from '../todo-template-driven-form/todo-template-driven-form';

@Component({
  selector: 'app-todo-list',
  standalone: true,
  imports: [
    CommonModule, 
    TodoPipe, 
    TodoDirective,
    TodoDetailComponent,
    UpdateTodoComponent,
    TodoTemplateDrivenFormComponent
  ],
  templateUrl: './todo-list.html',
  styleUrls: ['./todo-list.css']
})
export class TodoListComponent implements OnInit {
  todos: Todo[] = [];
  selectedTodo: Todo | null = null;
  showDetail = false;
  showUpdate = false;
  showAddForm = false;

  constructor(private todoService: TodoService) {}

  ngOnInit() {
    this.loadTodos();
  }

  loadTodos() {
    this.todoService.getTodos().subscribe({
      next: (todos) => {
        this.todos = todos;
      },
      error: (error) => {
        console.error('Error loading todos:', error);
        alert('Error loading todos. Please try again.');
      }
    });
  }

  deleteTodo(todoId: number) {
    if (confirm('Are you sure you want to delete this todo?')) {
      this.todoService.deleteTodo(todoId).subscribe({
        next: () => {
          // IMPORTANT: Crée un NOUVEAU tableau
          this.todos = this.todos.filter(t => t.todoId !== todoId);
          // Force un rechargement pour être sûr
          this.loadTodos();
        },
        error: (error) => {
          console.error('Error deleting todo:', error);
          alert('Error deleting todo. Please try again.');
        }
      });
    }
  }

  showTodoDetail(todo: Todo) {
    this.selectedTodo = todo;
    this.showDetail = true;
  }

  hideDetail() {
    this.showDetail = false;
    this.selectedTodo = null;
  }

  showUpdateForm(todo: Todo) {
    this.selectedTodo = { ...todo };
    this.showUpdate = true;
  }

  hideUpdateForm() {
    this.showUpdate = false;
    this.selectedTodo = null;
  }

  showAddTodoForm() {
    this.showAddForm = true;
  }

  hideAddTodoForm() {
    this.showAddForm = false;
  }

  onTodoAdded(newTodo: Todo) {
    // Solution 100% garantie : recharger la liste complète
    this.todoService.getTodos().subscribe(todos => {
      this.todos = todos;
      this.hideAddTodoForm();
    });
  }

  onTodoUpdated(updatedTodo: Todo) {
    // Solution 100% garantie : recharger la liste complète
    this.todoService.getTodos().subscribe(todos => {
      this.todos = todos;
      this.hideUpdateForm();
    });
  }

  // Fonction pour trackBy (améliore les performances)
  trackByTodoId(index: number, todo: Todo): number {
    return todo.todoId;
  }
}