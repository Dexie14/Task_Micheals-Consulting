import { useQuery } from "@tanstack/react-query";

import axiosInstance from "@/hooks/axiosInstace";

export interface Response {
  success: boolean;
  message: string;
  data: any;
}

export const QUERY_KEY_getTask = "gettask";

const getTask = async (
  params: Record<string, any> = {}
): Promise<Response> => {
  const response = await axiosInstance.get(`/task`, {
    params,
  });

  console.log(response);

  return response.data;
};

const useGetTask = (params?: Record<string, any>) => {
  return useQuery<Response>({
    queryKey: [QUERY_KEY_getTask, params],
    queryFn: () => getTask(params),
    staleTime: 10,
  });
};

export { useGetTask };
