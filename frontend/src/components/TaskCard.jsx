const TaskCard = ({ task }) => {
  // Helper to change badge color based on priority
  const priorityColor = {
    High: 'bg-red-100 text-red-700',
    Medium: 'bg-yellow-100 text-yellow-700',
    Low: 'bg-green-100 text-green-700',
  };

  return (
    <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-200 hover:shadow-md transition cursor-pointer mb-3">
      <div className="flex justify-between items-start mb-2">
        <span className={`text-xs font-bold px-2 py-1 rounded ${priorityColor[task.priority] || 'bg-blue-100 text-blue-700'}`}>
          {task.priority || 'Normal'}
        </span>
      </div>
      <h3 className="font-semibold text-gray-800 mb-1">{task.title}</h3>
      <p className="text-sm text-gray-500 line-clamp-2">
        {task.description || 'No description provided.'}
      </p>
      <div className="mt-4 pt-3 border-t border-gray-100 flex justify-between items-center">
        <span className="text-[10px] text-gray-400 uppercase tracking-widest font-bold">
          {new Date(task.createdAt).toLocaleDateString()}
        </span>
      </div>
    </div>
  );
};

export default TaskCard;