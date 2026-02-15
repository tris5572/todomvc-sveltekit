import type { Filter, Todo } from './types';

let todos = $state<Todo[]>([
	{ id: 1, title: 'Learn Svelte', completed: false },
	{ id: 2, title: 'Build a TODO app', completed: true }
]);

/** Todo のリストを取得する */
export function getTodos(filter: Filter = 'all') {
	if (filter === 'active') {
		return todos.filter((todo) => !todo.completed);
	}
	if (filter === 'completed') {
		return todos.filter((todo) => todo.completed);
	}
	return todos;
}

/** 未完了 Todo の件数を取得する */
export function getRemainingCount() {
	return todos.filter((todo) => !todo.completed).length;
}

/** Todo アイテムを追加する */
export function addTodo(todo: Todo) {
	todos.push(todo);
}

/** Todo アイテムのタイトルを編集する */
export function editTodoTitle(id: number, title: string) {
	todos = todos.map((t) => (t.id === id ? { id, title, completed: t.completed } : t));
}

/** 指定した ID の Todo アイテムを削除する */
export function deleteTodo(id: number) {
	todos = todos.filter((t) => t.id !== id);
}

/** 完了した Todo アイテムを削除する*/
export function clearCompleted() {
	todos = todos.filter((t) => !t.completed);
}

/** テスト用: Todo リストをリセットする */
export function resetTodos() {
	todos = [];
}
