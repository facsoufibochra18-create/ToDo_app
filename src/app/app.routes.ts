import { Routes } from '@angular/router';
import { TodoListComponent } from './components/todo-list/todo-list';
import { TodoReactiveFormComponent } from './components/todo-reactive-form/todo-reactive-form';
import { TodoTemplateDrivenFormComponent } from './components/todo-template-driven-form/todo-template-driven-form';
import { TodoDetailComponent } from './components/todo-detail/todo-detail';
import { UpdateTodoComponent } from './components/update-todo/update-todo';
import { AuthGuard } from './guards/auth.guard';

export const routes: Routes = [
  { 
    path: '', 
    redirectTo: '/todos', 
    pathMatch: 'full' 
  },
  { 
    path: 'todos', 
    component: TodoListComponent, 
    canActivate: [AuthGuard]  // ← Protection ajoutée ici
  },
  { 
    path: 'todos/:id', 
    component: TodoDetailComponent, 
    canActivate: [AuthGuard]  // ← Protection ajoutée ici
  },
  { 
    path: 'todos/:id/edit', 
    component: UpdateTodoComponent, 
    canActivate: [AuthGuard]  // ← Protection ajoutée ici
  },
  { 
    path: 'new', 
    component: TodoTemplateDrivenFormComponent, 
    canActivate: [AuthGuard]  // ← Protection ajoutée ici
  },
  { 
    path: 'login', 
    component: TodoReactiveFormComponent 
  },
  { 
    path: '**', 
    redirectTo: '/todos' 
  }
];