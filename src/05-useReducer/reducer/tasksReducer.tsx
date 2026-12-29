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

export const getTasksInitialState = (): TaskState => {
  const localStorageState = localStorage.getItem('taks-state');

  if (!localStorageState)
    return {
      todos: [],
      length: 0,
      completed: 0,
      pending: 0
    }
  
  return JSON.parse(localStorageState);
}

const numberOfItems = (todos: Todo[]): number => {
  return todos.length;
}

const completedItems = (todos: Todo[]): number => {
  return todos.filter(todo => todo.completed).length;
}

const pendingItems = (todos: Todo[]): number => {
  return todos.filter(todo => !todo.completed).length;
}

export const tasksReducer = (state: TaskState, action: TaskAction): TaskState => {
  switch(action.type) {
    case "ADD_TODO":
      const newTodo: Todo = {
        id: Date.now(),
        text: action.payload,
        completed: false
      };
      const newTodoList = [...state.todos, newTodo];

      return {
        ...state,
        todos: newTodoList,
        length: numberOfItems(newTodoList),
        // completed: completedItems(newTodoList), // no se requiere porque no cambia
        pending: pendingItems(newTodoList)
      };

    case "TOGGLE_TODO":
      const updateTodos = state.todos.map(todo => {
        if (todo.id === action.payload)
          return {...todo, completed: !todo.completed}

        return todo
      });

      return {
        ...state,
        todos: updateTodos,
        length: numberOfItems(updateTodos),
        completed: completedItems(updateTodos),
        pending: pendingItems(updateTodos)
      };

    case "DELETE_TODO":
      const filteredTodos = state.todos.filter(todo => todo.id != action.payload)
      return {
        ...state,
        todos: filteredTodos,
        length: numberOfItems(filteredTodos),
        completed: completedItems(filteredTodos),
        pending: pendingItems(filteredTodos)
      }

    default:
      return state;
  }
}
