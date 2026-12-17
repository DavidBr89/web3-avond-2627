import { useMutation, useQueryClient } from "@tanstack/react-query";
import { registerRequest } from "../api/auth";

export const useRegisterMutation = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: registerRequest,
    onSuccess: ({ data: user }) => {
      queryClient.setQueryData(["verify"], user);
    },
  });
};
