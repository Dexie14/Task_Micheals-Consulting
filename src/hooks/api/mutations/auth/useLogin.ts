import { AxiosError } from "axios";
import { useMutation } from "@tanstack/react-query";

import axiosPublic from "@/hooks/axiosPublic";

type ResponseType = {
  status: boolean;
  data: string;
};

type ErrorType = { error: string; success: boolean };

const LoginAdmin = (formData: FormData): Promise<any> => {
  return axiosPublic.post(`/user/login`, formData);
};

const useLoginAdmin = () => {
  return useMutation<ResponseType, AxiosError<ErrorType>, FormData>({
    mutationFn: (formData: FormData) => LoginAdmin(formData),
  });
};

export default useLoginAdmin;
