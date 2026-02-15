import React from 'react';
import { useBoardStore } from '@/store/boardStore';
import { formatDistanceToNow } from 'date-fns';
import { History, Plus, FileEdit, Trash2, ArrowRight } from 'lucide-react';

export function ActivityLog() {
  const activityLog = useBoardStore((state) => state.activityLog);

  if (activityLog.length === 0) {
    return (
      <div className="p-8 text-center text-gray-400 text-sm">
        <History className="w-8 h-8 mx-auto mb-2 opacity-20" />
        No activity yet
      </div>
    );
  }

  const getIcon = (action) => {
    switch (action) {
      case 'created': return <Plus className="w-3 h-3 text-green-600" />;
      case 'edited': return <FileEdit className="w-3 h-3 text-blue-600" />;
      case 'deleted': return <Trash2 className="w-3 h-3 text-red-600" />;
      case 'moved': return <ArrowRight className="w-3 h-3 text-purple-600" />;
      default: return <History className="w-3 h-3 text-gray-500" />;
    }
  };

  const getText = (log) => {
      switch (log.action) {
          case 'created':
              return <span>Created <strong>{log.taskTitle}</strong></span>;
          case 'edited':
              return <span>Edited <strong>{log.taskTitle}</strong></span>;
          case 'deleted':
              return <span>Deleted <strong>{log.taskTitle}</strong></span>;
          case 'moved':
              // Capitalize first letter of column
              const col = log.toColumn.charAt(0).toUpperCase() + log.toColumn.slice(1);
              return <span>Moved <strong>{log.taskTitle}</strong> to {col}</span>;
          default:
              return <span>Unknown action</span>;
      }
  }

  return (
    <ul className="divide-y divide-gray-50">
      {activityLog.map((log) => (
        <li key={log.id} className="p-4 hover:bg-gray-50 transition-colors">
          <div className="flex gap-3">
             <div className="mt-1 bg-gray-100 p-1.5 rounded-full h-fit">
                 {getIcon(log.action)}
             </div>
             <div>
                 <p className="text-sm text-gray-700 leading-snug">
                     {getText(log)}
                 </p>
                 <span className="text-xs text-gray-400 mt-1 block">
                     {formatDistanceToNow(new Date(log.timestamp), { addSuffix: true })}
                 </span>
             </div>
          </div>
        </li>
      ))}
    </ul>
  );
}
