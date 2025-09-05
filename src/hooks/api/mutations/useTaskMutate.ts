
import { useMutation, useQueryClient } from "@tanstack/react-query";
import axiosInstance from "@/hooks/axiosInstace";
import { QUERY_KEY_getTask } from "@/hooks/api/queries/task/getTask";

export const useAddTask = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (payload: { description: string }) =>
      axiosInstance.post("/task", payload),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [QUERY_KEY_getTask] });
    },
  });
};

export const useUpdateTask = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (payload: { id: string; description: string }) =>
      axiosInstance.put(`/task/${payload.id}`, {
        description: payload.description,
      }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [QUERY_KEY_getTask] });
    },
  });
};

export const useDeleteTask = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => axiosInstance.delete(`/task/${id}`),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [QUERY_KEY_getTask] });
    },
  });
};
