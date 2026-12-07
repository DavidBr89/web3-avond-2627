import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  loginSchema,
  type LoginCredentials,
  type LoginSchema,
} from "../schemas/authSchema";
import { useAuth } from "../hooks/useAuth";
import { useNavigate } from "react-router";

const LoginPage = () => {
  const { login } = useAuth();
  const navigate = useNavigate();

  const { register, handleSubmit, formState } = useForm<
    LoginSchema,
    unknown,
    LoginCredentials
  >({
    defaultValues: {
      email: "",
      password: "",
    },
    resolver: zodResolver(loginSchema),
    mode: "onBlur",
  });

  const onSubmit = async (data: LoginCredentials) => {
    console.log(data);
    //    POST naar localhost:3000
    await login.mutateAsync(data);
    navigate("/events", { replace: true });
  };

  return (
    <div className="min-h-screen flex flex-col justify-center items-center p-4">
      <div className="m-4 w-2/3 p-4 rounded-lg shadow-2xl">
        <h1 className="text-2xl font-bold text-center">Inloggen</h1>
        <form
          className="flex flex-col gap-6 my-4 w-full"
          onSubmit={handleSubmit(onSubmit)}>
          <div className="flex flex-col gap-2">
            <label htmlFor="email">Email</label>
            <input
              className="border rounded-lg px-4 py-2 block w-full"
              type="email"
              placeholder="Email"
              id="email"
              {...register("email")}
            />
            {formState.errors.email && (
              <p className="text-red-600 text-sm font-bold">
                {formState.errors.email.message}
              </p>
            )}
          </div>
          <label htmlFor="password">Wachtwoord</label>
          <input
            className="border rounded-lg px-4 py-2"
            type="password"
            id="password"
            {...register("password")}
            placeholder="*****"
          />
          {formState.errors.password && (
            <p className="text-red-600 text-sm font-bold">
              {formState.errors.password.message}
            </p>
          )}
          <div></div>

          <button
            className="px-4 py-2 text-center bg-amber-500 hover:bg-amber-600 text-white font-bold rounded-lg cursor-pointer "
            type="submit">
            Inloggen
          </button>
        </form>
      </div>
    </div>
  );
};

export default LoginPage;
