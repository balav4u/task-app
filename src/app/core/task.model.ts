// A "model" is just the shape of our data. Every task looks like this.
export interface Task {
  id: number;
  title: string;
  done: boolean;
}

// The shape the fake server (JSONPlaceholder) sends back. We convert it to our own Task.
export interface ApiTodo {
  id: number;
  title: string;
  completed: boolean;
}
