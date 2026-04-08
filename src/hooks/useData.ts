import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { apiClient, createService } from "../api/client";
import type { Alert, TeamMember } from "../types";

// Professional Service definitions
const alertService = createService<Alert>("alerts");
const teamService = createService<TeamMember>("team");

// Scalable Hooks for Alerts
export const useAlerts = () => {
  return useQuery({
    queryKey: ["alerts"],
    queryFn: alertService.getAll,
  });
};

export const useCreateAlert = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: alertService.create,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["alerts"] });
    },
  });
};

// Scalable Hooks for Team
export const useTeam = () => {
  return useQuery({
    queryKey: ["team"],
    queryFn: teamService.getAll,
  });
};

// High-end Session status check (ready for backend)
export const useMe = () => {
    return useQuery({
        queryKey: ["me"],
        queryFn: async () => (await apiClient.get("/auth/me")).data,
        retry: false,
        enabled: !!localStorage.getItem("token")
    })
}
