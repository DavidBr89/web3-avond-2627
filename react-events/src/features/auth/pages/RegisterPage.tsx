import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  registerSchema,
  type RegisterCredentials,
  type RegisterSchema,
} from "../schemas/authSchema";
import { useAuth } from "../hooks/useAuth";
import { useNavigate } from "react-router";

const RegisterPage = () => {
  const { register, handleSubmit, formState } = useForm<
    RegisterSchema,
    unknown,
    RegisterCredentials
  >({
    defaultValues: {
      email: "",
      password: "",
      confirmPassword: "",
    },
    resolver: zodResolver(registerSchema),
    mode: "onBlur",
  });

  const { registerMutation } = useAuth();
  const navigate = useNavigate();

  const onSubmit = (data: RegisterCredentials) => {
    registerMutation.mutate(data, {
      onSuccess: () => {
        navigate("/events", { replace: true });
      },
    });
  };

  return (
    <div className="min-h-screen flex flex-col justify-center items-center p-4">
      <div className="m-4 w-2/3 p-4 rounded-lg shadow-2xl">
        <h1 className="text-2xl font-bold text-center">Registreren</h1>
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

          <div className="flex flex-col gap-2">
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
          </div>

          <div className="flex flex-col gap-2">
            <label htmlFor="confirmPassword">Bevestig Wachtwoord</label>
            <input
              className="border rounded-lg px-4 py-2"
              type="password"
              id="confirmPassword"
              {...register("confirmPassword")}
              placeholder="*****"
            />
            {formState.errors.confirmPassword && (
              <p className="text-red-600 text-sm font-bold">
                {formState.errors.confirmPassword.message}
              </p>
            )}
          </div>

          <button
            className="px-4 py-2 text-center bg-amber-500 hover:bg-amber-600 text-white font-bold rounded-lg cursor-pointer "
            type="submit">
            Registreren
          </button>
        </form>
      </div>
    </div>
  );
};

export default RegisterPage;
