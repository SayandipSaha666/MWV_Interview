import React from "react";
import { Pencil, Trash2 } from "lucide-react";

const statusConfig = {
  todo: { label: "To Do", className: "badge-todo" },
  inProgress: { label: "In Progress", className: "badge-inprogress" },
  done: { label: "Done", className: "badge-done" },
};


function TaskItem({
  item,
  handleDelete,
  handleUpdate,
}) {
  const status = statusConfig[item?.status] || statusConfig.todo;

  return (
    <div className="animate-fade-in-up">
      {/* CARD */}
      <div className="group flex flex-col gap-4 rounded-2xl border border-border/60 bg-white/80 p-6 shadow-sm shadow-slate-900/[0.03] backdrop-blur-sm transition-all duration-300 hover:shadow-md hover:shadow-slate-900/[0.06] hover:-translate-y-0.5 hover:border-indigo-200/50">
        
        {/* HEADER */}
        <div>
          <div className="flex items-start justify-between gap-3">
            
            {/* TITLE */}
            {item?.title && (
              <h3 className="text-base font-semibold leading-snug text-foreground max-w-[220px] truncate">
                {item.title}
              </h3>
            )}

            {/* STATUS + PRIORITY */}
            <div className="flex items-center gap-1.5">
              {priority && (
                <span className={`badge ${priority.className}`}>
                  {priority.label}
                </span>
              )}
              <span className={`badge ${status.className}`}>
                {status.label}
              </span>
            </div>
          </div>

          {/* DESCRIPTION */}
          {item?.description && (
            <p className="mt-1.5 text-sm text-muted-foreground leading-relaxed">
              {item.description}
            </p>
          )}
        </div>

        {/* FOOTER */}
        <div className="flex w-full items-center gap-2 pt-2 border-t border-border/40">
          
          {/* EDIT */}
          <button
            onClick={() => handleUpdate(item)}
            className="flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium text-muted-foreground transition-all duration-200 hover:bg-indigo-50 hover:text-indigo-600 cursor-pointer"
          >
            <Pencil size={13} />
            Edit
          </button>

          {/* DELETE */}
          <button
            onClick={() => handleDelete(item?._id)}
            className="flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium text-muted-foreground transition-all duration-200 hover:bg-red-50 hover:text-red-600 cursor-pointer"
          >
            <Trash2 size={13} />
            Delete
          </button>
        </div>
      </div>
    </div>
  );
}

export default TaskItem;