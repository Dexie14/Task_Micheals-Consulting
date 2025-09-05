import TextAreaField from "@/components/input/TextAreaField";
import { useGetTask } from "@/hooks/api/queries/task/getTask";
import {
  useAddTask,
  useDeleteTask,
  useUpdateTask,
} from "@/hooks/api/mutations/useTaskMutate";
import { useState } from "react";
import { toast } from "sonner";

const TaskPage = () => {
  const [description, setDescription] = useState("");
  const [editingTask, setEditingTask] = useState<{
    id: string;
    description: string;
  } | null>(null);

  const { data, isLoading } = useGetTask();
  const { mutateAsync: addTask, isPending: adding } = useAddTask();
  const { mutateAsync: updateTask, isPending: updating } = useUpdateTask();
  const { mutateAsync: deleteTask, isPending: deleting } = useDeleteTask();

  const handleAddOrUpdate = async () => {
    try {
      if (editingTask) {
        await updateTask({ id: editingTask.id, description });
        toast.success("Task updated successfully");
        setEditingTask(null);
      } else {
        await addTask({ description });
        toast.success("Task added successfully");
      }
      setDescription("");
    } catch (err: any) {
      toast.error(err?.response?.data?.message || "Error occurred");
    }
  };

  const handleDelete = async (id: string) => {
    try {
      await deleteTask(id);
      toast.success("Task deleted");
    } catch (err: any) {
      toast.error("Failed to delete task");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 py-10">
      <div className="bg-white w-full max-w-2xl shadow-lg rounded-xl p-8">
        <h1 className="text-2xl font-bold text-center text-blue-700 mb-6">
          ✅ TODO LIST
        </h1>

        <div className="space-y-4 mb-8">
          <TextAreaField
            name="description"
            label="Task Description"
            value={description}
            placeholder="Write your task here..."
            onChange={(e: React.ChangeEvent<HTMLTextAreaElement>) =>
              setDescription(e.target.value)
            }
            rows={2}
          />
          <button
            onClick={handleAddOrUpdate}
            disabled={adding || updating}
            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 rounded-lg shadow-md disabled:opacity-50"
          >
            {editingTask ? "Update Task" : "Add Task"}
          </button>
        </div>

        {/* Task List */}
        {isLoading ? (
          <p className="text-center text-gray-500">Loading tasks...</p>
        ) : (
          <ul className="space-y-3">
            {data?.data?.map((task: any) => (
              <li
                key={task.id}
                className="flex justify-between items-center bg-gray-100 p-3 rounded-lg shadow-sm"
              >
                <span>{task.description}</span>
                <div className="space-x-2">
                  <button
                    onClick={() => {
                      setEditingTask({
                        id: task.id,
                        description: task.description,
                      });
                      setDescription(task.description);
                    }}
                    className="px-3 py-1 bg-yellow-400 hover:bg-yellow-500 text-sm rounded-lg"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => handleDelete(task.id)}
                    disabled={deleting}
                    className="px-3 py-1 bg-red-500 hover:bg-red-600 text-sm text-white rounded-lg disabled:opacity-50"
                  >
                    Delete
                  </button>
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
};

export default TaskPage;
