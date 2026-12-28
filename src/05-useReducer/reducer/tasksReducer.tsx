import type { Todo } from "../TaskApp"

interface TaskState {
  todos: Todo[];
  length: number;
  completed: number;
  pending: number;
}

export type TaskAction = 
| { type: 'ADD_TODO', payload: string }
| { type: 'TOGGLE_TODO', payload: number }
| { type: 'DELETE_TODO', payload: number }

export const tasksReducer = (state: TaskState, action: TaskAction): TaskState => {
  switch(action.type) {
    case "ADD_TODO":
      const newTodo: Todo = {
        id: Date.now(),
        text: action.payload,
        completed: false
      };

      return {
        ...state,
        todos: [...state.todos, newTodo]
      };

    case "TOGGLE_TODO":
      const updateTodos = state.todos.map(todo => {
        if (todo.id === action.payload)
          return {...todo, completed: !todo.completed}

        return todo
      });

      return {
        ...state,
        todos: updateTodos
      };

    case "DELETE_TODO":
      return {
        ...state,
        todos: state.todos.filter(todo => todo.id != action.payload)
      }

    default:
      return state;
  }
}
