import ButtonComp from "@/components/General/ButtonComp";
import InputField from "@/components/input/InputField";
import PasswordInput from "@/components/input/PasswordInput";
import useLoginAdmin from "@/hooks/api/mutations/auth/useLogin";
import { useAuthStore } from "@/store/authStore";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const { setAccessToken, setCurrentUser } = useAuthStore();
  const { mutateAsync, isPending } = useLoginAdmin();
  const navigate = useNavigate();

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const data: any = { email, password };

    try {
      const formData = new FormData();
      Object.keys(data).forEach((key) => {
        if (data[key] !== undefined && data[key] !== null) {
          formData.append(key, data[key].toString());
        }
      });

      await mutateAsync(formData, {
        onSuccess: (response: any) => {
          const token = response?.data?.data?.token;
          const user = response?.data?.data;

          if (token) {
            setAccessToken(token);
            setCurrentUser(user);
          }
          navigate("/task");
          toast.success(response?.data?.message || "Login successful");
        },
        onError: (error: any) => {
          toast.error(error?.response?.data?.message || "Invalid login");
        },
      });
    } catch (error) {
      console.log("An error occurred: ", error);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-green-200 via-white to-green-100">
      <div className="bg-white shadow-xl rounded-2xl p-8 w-full max-w-md">
        <h2 className="text-2xl font-bold text-center text-green-700 mb-6">
           Login
        </h2>

        <form onSubmit={onSubmit} className="space-y-5">
          <InputField
            type="email"
            name="email"
            label="Email Address"
            value={email}
            placeholder="Enter your email"
            onChange={(e) => setEmail(e.target.value)}
          />
          <PasswordInput
            name="password"
            placeholder="Enter password"
            label="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          <ButtonComp
            text="Login"
            isLoading={isPending}
            className="w-full h-[50px] font-semibold rounded-lg bg-green-600 hover:bg-green-700 text-white shadow-md"
          />
        </form>

      
      </div>
    </div>
  );
};

export default Login;
