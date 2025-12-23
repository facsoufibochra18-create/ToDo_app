import { Pipe, PipeTransform } from '@angular/core';
import { Todo } from '../interfaces/todo';

@Pipe({
  name: 'todo',
  pure: true // DOIT ÊTRE true (par défaut)
})
export class TodoPipe implements PipeTransform {
  transform(todos: Todo[]): Todo[] {
    if (!todos) return [];
    
    const now = new Date().getTime();
    const twoDays = 2 * 24 * 60 * 60 * 1000;

    return todos.map(todo => {
      const todoCopy = { ...todo }; // Crée une copie pour éviter les mutations
      
      if (!todo.end_date) {
        (todoCopy as any).isUrgent = false;
        return todoCopy;
      }
      
      const endDate = new Date(todo.end_date).getTime();
      
      if (endDate > now && endDate - now <= twoDays) {
        (todoCopy as any).isUrgent = true;
      } else {
        (todoCopy as any).isUrgent = false;
      }
      
      return todoCopy;
    });
  }
}