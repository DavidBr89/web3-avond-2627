import { useQuery } from "@tanstack/react-query";
import { verifyRequest } from "../api/auth";

export const useVerifyRequest = () =>
  useQuery({
    queryKey: ["verify"],
    queryFn: verifyRequest,
  });
