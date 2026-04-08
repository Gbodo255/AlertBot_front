import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { apiClient } from "../api/client";
import type { Alert, TeamMember } from "../types";

const normalizeAlert = (raw: any): Alert => {
  const dateValue = raw.sent_at ?? raw.created_at ?? raw.updated_at ?? raw.createdAt;
  const date = dateValue ? new Date(dateValue).toLocaleDateString("fr-FR", { day: "2-digit", month: "2-digit", year: "numeric" }) : "";
  const reporterName = raw.reporter_name || raw.user?.name || raw.user?.email || "Anonyme";

  return {
    id: String(raw.id ?? ""),
    reporter: reporterName,
    type: raw.type ?? "Alerte",
    urgency: raw.urgency_level ?? "Moyen",
    status: raw.status === "failed" ? "failed" : raw.status === "pending" ? "pending" : "sent",
    date,
    avatar: reporterName.charAt(0).toUpperCase() || "A",
    details: raw.content ?? raw.description ?? "",
  };
};

const alertService = {
  getAll: async () => {
    const response = await apiClient.get("/alerts");
    const rawAlerts = response.data?.data ?? [];
    return rawAlerts.map(normalizeAlert);
  },
  create: async (payload: {
    reporter_name: string;
    content: string;
    type: string;
    urgency_level: string;
    channels?: string[];
  }) => {
    const response = await apiClient.post("/alerts", payload);
    return normalizeAlert(response.data?.data);
  },
};

const defaultTeam: TeamMember[] = [
  { id: "1", name: "Alice Martin", role: "admin", email: "alice@example.com", status: "online", avatar: "A" },
  { id: "2", name: "Lucas Dupont", role: "dev", email: "lucas@example.com", status: "offline", avatar: "L" },
  { id: "3", name: "Maya Durand", role: "viewer", email: "maya@example.com", status: "online", avatar: "M" },
];

export const useAlerts = () => {
  return useQuery<Alert[]>({
    queryKey: ["alerts"],
    queryFn: alertService.getAll,
    initialData: [],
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

export const useTeam = () => {
  return useQuery<TeamMember[]>({
    queryKey: ["team"],
    queryFn: async () => defaultTeam,
    staleTime: Infinity,
    initialData: defaultTeam,
  });
};
