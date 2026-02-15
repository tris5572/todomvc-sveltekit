import { describe, expect, test, beforeEach } from 'vitest';
import type { Todo } from './types';
import { createTodosStore } from './todos.svelte';

let testIdCounter = 0;
let store = createTodosStore([]);

/**
 * テスト用のTODOオブジェクトを生成するファクトリー関数
 * @param overrides - デフォルト値を上書きするプロパティ
 */
function createTestTodo(overrides?: Partial<Todo>): Todo {
	const defaultTodo: Todo = {
		id: ++testIdCounter,
		title: `Test TODO ${testIdCounter}`,
		completed: false
	};
	return { ...defaultTodo, ...overrides };
}

beforeEach(() => {
	store = createTodosStore([]);
	testIdCounter = 0; // 各テスト前にカウンターをリセット
});

describe('todos', () => {
	describe('getTodos', () => {
		test('初期状態のTODOリストを取得できる', () => {
			const todos = store.getTodos();

			expect(Array.isArray(todos)).toBe(true);
			expect(todos).toHaveLength(0);
		});

		test('追加されたTODOを取得できる', () => {
			const newTodo = createTestTodo();
			store.addTodo(newTodo);

			const todos = store.getTodos();

			expect(todos).toHaveLength(1);
			expect(todos[0]).toEqual(newTodo);
		});

		test('active フィルターで未完了のみ取得できる', () => {
			const activeTodo = createTestTodo({ completed: false });
			const completedTodo = createTestTodo({ completed: true });
			store.addTodo(activeTodo);
			store.addTodo(completedTodo);

			const todos = store.getTodos('active');

			expect(todos).toHaveLength(1);
			expect(todos[0]).toEqual(activeTodo);
		});

		test('completed フィルターで完了済みのみ取得できる', () => {
			const activeTodo = createTestTodo({ completed: false });
			const completedTodo = createTestTodo({ completed: true });
			store.addTodo(activeTodo);
			store.addTodo(completedTodo);

			const todos = store.getTodos('completed');

			expect(todos).toHaveLength(1);
			expect(todos[0]).toEqual(completedTodo);
		});
	});

	describe('getRemainingCount', () => {
		test('未完了の件数を返す', () => {
			store.addTodo(createTestTodo({ completed: false }));
			store.addTodo(createTestTodo({ completed: true }));
			store.addTodo(createTestTodo({ completed: false }));

			expect(store.getRemainingCount()).toBe(2);
		});
	});

	describe('addTodo', () => {
		test('新しいTODOアイテムを追加できる', () => {
			const newTodo = createTestTodo({ title: '新しいTODO' });
			const initialLength = store.getTodos().length;

			store.addTodo(newTodo);

			const todos = store.getTodos();
			expect(todos).toHaveLength(initialLength + 1);
			expect(todos[todos.length - 1]).toEqual(newTodo);
		});

		test('完了済みのTODOアイテムも追加できる', () => {
			const completedTodo = createTestTodo({
				title: '完了TODO',
				completed: true
			});
			const initialLength = store.getTodos().length;

			store.addTodo(completedTodo);

			const todos = store.getTodos();
			expect(todos).toHaveLength(initialLength + 1);
			expect(todos[todos.length - 1].completed).toBe(true);
		});
	});

	describe('toggleTodoCompleted', () => {
		test('指定したTODOの完了状態を更新できる', () => {
			const testTodo = createTestTodo({ completed: false });
			store.addTodo(testTodo);

			store.toggleTodoCompleted(testTodo.id, true);

			const updated = store.getTodos().find((todo) => todo.id === testTodo.id);
			expect(updated?.completed).toBe(true);
		});

		test('存在しないIDを指定しても他のTODOに影響しない', () => {
			const testTodo = createTestTodo();
			store.addTodo(testTodo);

			store.toggleTodoCompleted(99999, true);

			expect(store.getTodos()).toContainEqual(testTodo);
		});
	});

	describe('editTodoTitle', () => {
		test('既存のTODOアイテムのタイトルを編集できる', () => {
			const testTodo = createTestTodo({ title: '編集前' });
			store.addTodo(testTodo);
			const newTitle = '編集後';

			store.editTodoTitle(testTodo.id, newTitle);

			const editedTodo = store.getTodos().find((t) => t.id === testTodo.id);
			expect(editedTodo).toBeDefined();
			expect(editedTodo?.title).toBe(newTitle);
			expect(editedTodo?.completed).toBe(false);
		});

		test('編集時に完了状態はそのまま維持される', () => {
			const testTodo = createTestTodo({
				title: '完了済みTODO',
				completed: true
			});
			store.addTodo(testTodo);
			const newTitle = '新しいタイトル';

			store.editTodoTitle(testTodo.id, newTitle);

			const editedTodo = store.getTodos().find((t) => t.id === testTodo.id);
			expect(editedTodo?.completed).toBe(true);
			expect(editedTodo?.title).toBe(newTitle);
		});

		test('存在しないIDを指定しても他のTODOに影響しない', () => {
			const testTodo = createTestTodo();
			store.addTodo(testTodo);
			const initialLength = store.getTodos().length;

			store.editTodoTitle(99999, '存在しないID');

			expect(store.getTodos()).toHaveLength(initialLength);
			expect(store.getTodos().find((t) => t.id === testTodo.id)).toEqual(testTodo);
		});
	});

	describe('deleteTodo', () => {
		test('指定したIDのTODOアイテムを削除できる', () => {
			const testTodo = createTestTodo({ title: '削除対象のTODO' });
			store.addTodo(testTodo);
			const beforeLength = store.getTodos().length;

			store.deleteTodo(testTodo.id);

			expect(store.getTodos()).toHaveLength(beforeLength - 1);
			expect(store.getTodos().find((t) => t.id === testTodo.id)).toBeUndefined();
		});

		test('存在しないIDを指定しても他のTODOに影響しない', () => {
			const testTodo = createTestTodo();
			store.addTodo(testTodo);
			const initialLength = store.getTodos().length;

			store.deleteTodo(99999);

			expect(store.getTodos()).toHaveLength(initialLength);
			expect(store.getTodos().find((t) => t.id === testTodo.id)).toBeDefined();
		});
	});

	describe('clearCompleted', () => {
		test('完了したTODOアイテムのみを削除できる', () => {
			const activeTodo = createTestTodo({
				title: '未完了TODO',
				completed: false
			});
			const completedTodo1 = createTestTodo({
				title: '完了TODO 1',
				completed: true
			});
			const completedTodo2 = createTestTodo({
				title: '完了TODO 2',
				completed: true
			});

			store.addTodo(activeTodo);
			store.addTodo(completedTodo1);
			store.addTodo(completedTodo2);

			store.clearCompleted();

			const todos = store.getTodos();
			expect(todos).not.toContainEqual(completedTodo1);
			expect(todos).not.toContainEqual(completedTodo2);
			expect(todos).toContainEqual(activeTodo);
			expect(todos.filter((t) => t.completed)).toHaveLength(0);
		});

		test('未完了のTODOは削除されない', () => {
			const activeTodo = createTestTodo({
				title: '未完了TODO',
				completed: false
			});
			store.addTodo(activeTodo);
			const initialLength = store.getTodos().length;

			store.clearCompleted();

			const todos = store.getTodos();
			expect(todos).toHaveLength(initialLength);
			expect(todos).toContainEqual(activeTodo);
		});

		test('完了したTODOがない場合、リストは変わらない', () => {
			const activeTodo = createTestTodo({ completed: false });
			store.addTodo(activeTodo);
			const initialLength = store.getTodos().length;

			store.clearCompleted();

			expect(store.getTodos()).toHaveLength(initialLength);
		});
	});
});
