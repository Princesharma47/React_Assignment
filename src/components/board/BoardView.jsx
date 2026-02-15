import { useState, useEffect, useMemo } from 'react';
import { DragDropContext } from '@hello-pangea/dnd';
import { useBoardStore } from '@/store/boardStore';
import { useAuthStore } from '@/store/authStore';
import { Column } from '@/components/board/Column';
import { TaskModal } from '@/components/board/TaskModal';
import { Plus, LogOut, Search, Filter, RefreshCw, History } from 'lucide-react';
import { ActivityLog } from '@/components/board/ActivityLog';

export default function BoardView() {
  const { columns, tasks, moveTask, addTask, updateTask, deleteTask, resetBoard } = useBoardStore();
  const logout = useAuthStore((state) => state.logout);
  const [isClient, setIsClient] = useState(false);
  
  // Modal State
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingTask, setEditingTask] = useState(null);
  const [defaultColumn, setDefaultColumn] = useState('todo');

  // Filter State
  const [searchQuery, setSearchQuery] = useState('');
  const [priorityFilter, setPriorityFilter] = useState('All');
  const [sortByDate, setSortByDate] = useState(false);
  
  // Sidebar/Drawer state for Activity Log
  const [isLogOpen, setIsLogOpen] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  const onDragEnd = (result) => {
    const { destination, source, draggableId } = result;
    if (!destination) return;
    if (destination.droppableId === source.droppableId && destination.index === source.index) return;
    moveTask(draggableId, destination.droppableId);
  };

  const handleCreateTask = (data) => {
      // Use the columnId from the form data, defaulting to the one passed when opening (or 'todo')
      addTask({ ...data });
      setIsModalOpen(false);
  };

  const handleUpdateTask = (data) => {
      if (editingTask) {
          updateTask(editingTask.id, data);
          setEditingTask(null);
          setIsModalOpen(false);
      }
  };

  const openCreateModal = (columnId = 'todo') => {
      setEditingTask(null);
      setDefaultColumn(columnId);
      setIsModalOpen(true);
  };

  const openEditModal = (task) => {
      setEditingTask(task);
      setIsModalOpen(true);
  };

  const handleDeleteTask = () => {
      if(editingTask) {
          if(confirm('Are you sure you want to delete this task?')) {
              deleteTask(editingTask.id);
              setEditingTask(null);
              setIsModalOpen(false);
          }
      }
  }

  const handleResetBoard = () => {
      if(confirm('Are you sure you want to reset the board? All tasks will be lost.')) {
          resetBoard();
      }
  }

  const filteredTasks = useMemo(() => {
      let result = [...tasks];

      if (searchQuery) {
          result = result.filter(t => t.title.toLowerCase().includes(searchQuery.toLowerCase()));
      }

      if (priorityFilter !== 'All') {
          result = result.filter(t => t.priority === priorityFilter);
      }

      if (sortByDate) {
          result.sort((a, b) => {
              if (!a.dueDate) return 1;
              if (!b.dueDate) return -1;
              return new Date(a.dueDate) - new Date(b.dueDate);
          });
      } else {
        result.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
      }

      return result;
  }, [tasks, searchQuery, priorityFilter, sortByDate]);

  if (!isClient) return null;

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <header className="bg-white border-b border-gray-200 sticky top-0 z-20 shadow-sm">
        <div className="px-6 py-4 flex items-center justify-between">
            <h1 className="text-xl font-bold text-gray-800 flex items-center gap-2">
            <span className="bg-primary/10 text-primary p-1.5 rounded-lg border border-primary/20">
                TB
            </span>
            Task Board
            </h1>
            <div className="flex items-center gap-3">
                <button 
                    onClick={() => setIsLogOpen(!isLogOpen)}
                    className={
                        `text-gray-500 hover:text-primary transition-colors p-2 rounded-full hover:bg-primary/5 ${isLogOpen ? 'bg-primary/10 text-primary' : ''}`
                    }
                    title="Activity Log"
                >
                    <History className="w-4 h-4" />
                </button>
                <div className="h-6 w-px bg-gray-200 mx-1"></div>
                <button 
                    onClick={handleResetBoard}
                    className="text-gray-500 hover:text-red-600 transition-colors p-2 rounded-full hover:bg-red-50"
                    title="Reset Board"
                >
                    <RefreshCw className="w-4 h-4" />
                </button>
                <div className="h-6 w-px bg-gray-200 mx-1"></div>
                <button 
                    onClick={openCreateModal}
                    className="bg-primary text-primary-foreground px-4 py-2 rounded-lg text-sm font-medium hover:bg-primary/90 transition-colors flex items-center gap-2 shadow-sm"
                >
                    <Plus className="w-4 h-4" />
                    New Task
                </button>
                <button 
                    onClick={logout}
                    className="bg-white text-gray-700 border border-gray-200 px-4 py-2 rounded-lg text-sm font-medium hover:bg-gray-50 transition-colors flex items-center gap-2"
                >
                    <LogOut className="w-4 h-4" />
                    Logout
                </button>
            </div>
        </div>
        
        {/* Toolbar */}
        <div className="px-6 py-3 bg-gray-50/50 border-b border-gray-200 flex flex-wrap gap-4 items-center">
            <div className="relative group">
                <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-primary transition-colors" />
                <input 
                    type="text" 
                    placeholder="Search tasks..." 
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-9 pr-4 py-1.5 bg-white border border-gray-200 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary w-64 transition-all"
                />
            </div>
            
            <div className="flex items-center gap-2">
                <Filter className="w-4 h-4 text-gray-400" />
                <select 
                    value={priorityFilter}
                    onChange={(e) => setPriorityFilter(e.target.value)}
                    className="bg-white border border-gray-200 rounded-md text-sm px-3 py-1.5 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary cursor-pointer"
                >
                    <option value="All">All Priorities</option>
                    <option value="High">High</option>
                    <option value="Medium">Medium</option>
                    <option value="Low">Low</option>
                </select>
            </div>

            <div className="flex items-center gap-2 ml-auto">
                <label className="flex items-center gap-2 text-sm text-gray-600 cursor-pointer select-none">
                    <input 
                        type="checkbox" 
                        checked={sortByDate}
                        onChange={(e) => setSortByDate(e.target.checked)}
                        className="rounded border-gray-300 text-primary focus:ring-primary"
                    />
                    Sort by Due Date
                </label>
            </div>
        </div>
      </header>
      
      <div className="flex flex-1 overflow-hidden">
        <main className="flex-1 overflow-x-auto overflow-y-hidden">
            <div className="h-full p-6 inline-flex items-start gap-6 min-w-full">
                <DragDropContext onDragEnd={onDragEnd}>
                {columns.map((column) => (
                    <Column 
                        key={column.id} 
                        column={column} 
                        tasks={filteredTasks.filter(t => t.columnId === column.id)}
                        onTaskClick={openEditModal}
                        onAdd={openCreateModal}
                    />
                ))}
                </DragDropContext>
            </div>
        </main>
        
        {/* Activity Log Sidebar */}
        {isLogOpen && (
             <div className="w-80 border-l border-gray-200 bg-white shadow-xl z-30 animate-in slide-in-from-right duration-200">
                 <div className="p-4 border-b border-gray-100 flex items-center justify-between">
                     <h3 className="font-semibold text-gray-800">Activity Log</h3>
                     <button onClick={() => setIsLogOpen(false)} className="text-gray-400 hover:text-gray-600">
                         <span className="sr-only">Close</span>
                         <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                           <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                         </svg>
                     </button>
                 </div>
                 <div className="h-full overflow-y-auto pb-20">
                     <ActivityLog />
                 </div>
             </div>
        )}
      </div>

      <TaskModal 
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSubmit={editingTask ? handleUpdateTask : handleCreateTask}
        initialData={editingTask}
        defaultColumnId={defaultColumn}
      />

       {editingTask && isModalOpen && (
           <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-[60]">
               <button 
                  onClick={handleDeleteTask}
                  className="bg-red-100 text-red-700 px-4 py-2 rounded-full text-sm font-medium hover:bg-red-200 shadow-sm transition-colors flex items-center gap-2"
               >
                 Delete Task
               </button>
           </div>
      )}
    </div>
  );
}
