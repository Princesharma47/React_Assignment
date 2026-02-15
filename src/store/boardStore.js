import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { v4 as uuidv4 } from 'uuid';

export const useBoardStore = create(
  persist(
    (set) => ({
      columns: [
        { id: 'todo', title: 'Todo' },
        { id: 'doing', title: 'Doing' },
        { id: 'done', title: 'Done' },
      ],
      tasks: [],
      activityLog: [],
      
      addTask: (task) => set((state) => {
        const newTask = { 
          id: uuidv4(), 
          createdAt: new Date().toISOString(),
          ...task 
        };
        const log = {
          id: uuidv4(),
          action: 'created',
          taskId: newTask.id,
          taskTitle: newTask.title,
          timestamp: new Date().toISOString(),
        };
        return { 
          tasks: [...state.tasks, newTask],
          activityLog: [log, ...state.activityLog].slice(0, 50) // Keep last 50
        };
      }),

      updateTask: (taskId, updates) => set((state) => {
        const task = state.tasks.find(t => t.id === taskId);
        if (!task) return {};
        
        const log = {
          id: uuidv4(),
          action: 'edited',
          taskId: taskId,
          taskTitle: task.title,
          timestamp: new Date().toISOString(),
        };

        return {
          tasks: state.tasks.map((t) => (t.id === taskId ? { ...t, ...updates } : t)),
          activityLog: [log, ...state.activityLog].slice(0, 50)
        };
      }),

      deleteTask: (taskId) => set((state) => {
        const task = state.tasks.find(t => t.id === taskId);
        const log = {
          id: uuidv4(),
          action: 'deleted',
          taskId: taskId,
          taskTitle: task ? task.title : 'Unknown',
          timestamp: new Date().toISOString(),
        };
        return {
          tasks: state.tasks.filter((t) => t.id !== taskId),
          activityLog: [log, ...state.activityLog].slice(0, 50)
        };
      }),

      moveTask: (taskId, newColumnId) => set((state) => {
        const task = state.tasks.find(t => t.id === taskId);
        if (task?.columnId === newColumnId) return {};

        const log = {
          id: uuidv4(),
          action: 'moved',
          taskId: taskId,
          taskTitle: task ? task.title : 'Unknown',
          toColumn: newColumnId,
          timestamp: new Date().toISOString(),
        };

        return {
          tasks: state.tasks.map((t) => (t.id === taskId ? { ...t, columnId: newColumnId } : t)),
          activityLog: [log, ...state.activityLog].slice(0, 50)
        };
      }),
      
      resetBoard: () => set({ tasks: [], activityLog: [] }),
    }),
    {
      name: 'task-board-storage',
    }
  )
);
