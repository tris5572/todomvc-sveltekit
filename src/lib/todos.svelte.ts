import type { Filter, Todo } from './types';

const DEFAULT_TODOS: Todo[] = [
	{ id: 1, title: 'Learn Svelte', completed: false },
	{ id: 2, title: 'Build a TODO app', completed: true }
];

export function createTodosStore(initialTodos: Todo[] = DEFAULT_TODOS) {
	let todos = $state<Todo[]>([...initialTodos]);

	/** Todo のリストを取得する */
	function getTodos(filter: Filter = 'all') {
		if (filter === 'active') {
			return todos.filter((todo) => !todo.completed);
		}
		if (filter === 'completed') {
			return todos.filter((todo) => todo.completed);
		}
		return todos;
	}

	/** 未完了 Todo の件数を取得する */
	function getRemainingCount() {
		return todos.filter((todo) => !todo.completed).length;
	}

	/** Todo アイテムを追加する */
	function addTodo(todo: Todo) {
		todos.push(todo);
	}

	/** Todo アイテムのタイトルを編集する */
	function editTodoTitle(id: number, title: string) {
		todos = todos.map((todo) => (todo.id === id ? { ...todo, title } : todo));
	}

	/** Todo アイテムの完了状態を切り替える */
	function toggleTodoCompleted(id: number, completed: boolean) {
		todos = todos.map((todo) => (todo.id === id ? { ...todo, completed } : todo));
	}

	/** 指定した ID の Todo アイテムを削除する */
	function deleteTodo(id: number) {
		todos = todos.filter((todo) => todo.id !== id);
	}

	/** 完了した Todo アイテムを削除する*/
	function clearCompleted() {
		todos = todos.filter((todo) => !todo.completed);
	}

	return {
		getTodos,
		getRemainingCount,
		addTodo,
		editTodoTitle,
		toggleTodoCompleted,
		deleteTodo,
		clearCompleted
	};
}

const todosStore = createTodosStore();

export const getTodos = todosStore.getTodos;
export const getRemainingCount = todosStore.getRemainingCount;
export const addTodo = todosStore.addTodo;
export const editTodoTitle = todosStore.editTodoTitle;
export const toggleTodoCompleted = todosStore.toggleTodoCompleted;
export const deleteTodo = todosStore.deleteTodo;
export const clearCompleted = todosStore.clearCompleted;
