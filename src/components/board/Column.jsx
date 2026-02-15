import React from 'react';
import { Droppable } from '@hello-pangea/dnd';
import { TaskCard } from './TaskCard';
import { cn } from '@/lib/utils';
import { MoreHorizontal, Plus } from 'lucide-react';

export const Column = ({ column, tasks, onTaskClick, onAdd }) => {
  return (
    <div className="flex flex-col h-full w-80 min-w-80 bg-gray-50/50 rounded-xl border border-gray-200/60 overflow-hidden">
      <div className="p-3 flex items-center justify-between border-b border-gray-100 bg-white/50 backdrop-blur-sm sticky top-0 z-10">
        <div className="flex items-center gap-2">
          <h3 className="font-semibold text-gray-700">{column.title}</h3>
          <span className="bg-gray-200 text-gray-600 text-xs px-2 py-0.5 rounded-full font-medium">
            {tasks.length}
          </span>
        </div>
        <div className="flex items-center gap-1">
            <button 
                onClick={() => onAdd(column.id)}
                className="p-1 hover:bg-gray-200 rounded text-gray-500 hover:text-primary transition-colors"
                title={`Add to ${column.title}`}
            >
                <Plus className="w-4 h-4" />
            </button>
            <button className="p-1 hover:bg-gray-200 rounded text-gray-400">
            <MoreHorizontal className="w-4 h-4" />
            </button>
        </div>
      </div>

      <Droppable droppableId={column.id}>
        {(provided, snapshot) => (
          <div
            {...provided.droppableProps}
            ref={provided.innerRef}
            className={cn(
              "flex-1 p-2 transition-colors overflow-y-auto custom-scrollbar",
              snapshot.isDraggingOver ? "bg-blue-50/50" : ""
            )}
          >
            {tasks.map((task, index) => (
              <TaskCard key={task.id} task={task} index={index} onClick={onTaskClick} />
            ))}
            {provided.placeholder}
          </div>
        )}
      </Droppable>
    </div>
  );
};
