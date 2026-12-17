import { useMutation, useQueryClient } from "@tanstack/react-query";
import { logoutRequest } from "../api/auth";

export const useLogoutMutation = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: logoutRequest,
    onSuccess: async () => {
      await queryClient.cancelQueries({ queryKey: ["verify"] });
      queryClient.setQueryData(["verify"], null);
    },
  });
};
