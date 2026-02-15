import React from 'react';
import { Draggable } from '@hello-pangea/dnd';
import { Calendar, Clock, AlertCircle } from 'lucide-react';
import { format } from 'date-fns';
import { cn } from '@/lib/utils';

const priorityColors = {
  Low: 'bg-green-100 text-green-800 border-green-200',
  Medium: 'bg-yellow-100 text-yellow-800 border-yellow-200',
  High: 'bg-red-100 text-red-800 border-red-200',
};

export const TaskCard = ({ task, index, onClick }) => {
  return (
    <Draggable draggableId={task.id} index={index}>
      {(provided, snapshot) => (
        <div
          ref={provided.innerRef}
          {...provided.draggableProps}
          {...provided.dragHandleProps}
          onClick={() => onClick(task)}
          className={cn(
            "p-3 mb-3 bg-white border border-gray-200 rounded-lg shadow-sm hover:shadow-md transition-shadow cursor-pointer",
            snapshot.isDragging && "shadow-lg ring-2 ring-primary ring-opacity-50 rotate-2"
          )}
          style={provided.draggableProps.style}
        >
          <div className="flex justify-between items-start mb-2">
            <span className={cn("text-xs font-medium px-2 py-0.5 rounded-full border", priorityColors[task.priority])}>
              {task.priority}
            </span>
            {task.dueDate && (
               <span className="text-xs text-muted-foreground flex items-center gap-1">
                 <Calendar className="w-3 h-3" />
                 {format(new Date(task.dueDate), 'MMM d')}
               </span>
            )}
          </div>
          <h4 className="text-sm font-semibold text-gray-900 mb-1 line-clamp-2">{task.title}</h4>
          {task.description && (
            <p className="text-xs text-gray-500 line-clamp-2 mb-2">{task.description}</p>
          )}
          
          <div className="flex items-center justify-between text-xs text-gray-400 mt-2">
             <div className="flex gap-1 flex-wrap">
                 {task.tags && task.tags.map(tag => (
                     <span key={tag} className="bg-gray-100 px-1.5 py-0.5 rounded text-gray-600">#{tag}</span>
                 ))}
             </div>
             <span className="text-[10px]">
                 {format(new Date(task.createdAt), 'h:mm a')}
             </span>
          </div>
        </div>
      )}
    </Draggable>
  );
};
