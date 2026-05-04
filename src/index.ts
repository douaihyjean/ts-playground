interface Todo {
  id: number;
  title: string;
  completed: boolean;
}

const todos: Todo[] = [];

function addTodo(title: string): Todo {
  const todo: Todo = { id: todos.length + 1, title, completed: false };
  todos.push(todo);
  return todo;
}

function completeTodo(id: number): void {
  const todo = todos.find(t => t.id === id);
  if (!todo) throw new Error(`Todo ${id} not found`);
  todo.completed = true;
}

addTodo("Set up TypeScript");
addTodo("Build PackRoute");
completeTodo(1);

console.log(todos);