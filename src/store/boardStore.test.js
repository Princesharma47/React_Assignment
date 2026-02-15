import { describe, it, expect, beforeEach } from 'vitest';
import { useBoardStore } from '../store/boardStore';

describe('Board Store', () => {
  beforeEach(() => {
    useBoardStore.getState().resetBoard();
  });

  it('should start with empty tasks', () => {
    const { tasks } = useBoardStore.getState();
    expect(tasks).toEqual([]);
  });

  it('should add a task', () => {
    const taskData = { title: 'Test Task', description: 'Description', columnId: 'todo' };
    useBoardStore.getState().addTask(taskData);
    
    const { tasks, activityLog } = useBoardStore.getState();
    expect(tasks).toHaveLength(1);
    expect(tasks[0].title).toBe('Test Task');
    expect(tasks[0].columnId).toBe('todo');
    expect(activityLog).toHaveLength(1);
    expect(activityLog[0].action).toBe('created');
  });

  it('should delete a task', () => {
    useBoardStore.getState().addTask({ title: 'Task to Delete', columnId: 'todo' });
    const task = useBoardStore.getState().tasks[0];
    
    useBoardStore.getState().deleteTask(task.id);
    
    const { tasks } = useBoardStore.getState();
    expect(tasks).toHaveLength(0);
  });
});
