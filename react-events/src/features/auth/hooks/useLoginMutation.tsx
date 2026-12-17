import { useMutation, useQueryClient } from "@tanstack/react-query";
import { loginRequest } from "../api/auth";

export const useLoginMutation = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: loginRequest,
    retry: false,
    onSuccess: ({ data: user }) => {
      queryClient.setQueryData(["verify"], user);
    },
  });
};
