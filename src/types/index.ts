export type Urgency = "Faible" | "Moyen" | "Critique";
export type AlertStatus = "sent" | "pending" | "resolved" | "failed";

export interface Alert {
  id: string;
  reporter: string;
  type: string;
  urgency: Urgency;
  status: AlertStatus;
  date: string;
  avatar: string;
  details: string;
}

export type UserRole = "admin" | "dev" | "viewer";
export type UserStatus = "online" | "offline";

export interface TeamMember {
  id: string;
  name: string;
  role: UserRole;
  email: string;
  status: UserStatus;
  avatar: string;
}

export interface PricingPlan {
  id: string;
  name: string;
  price: string;
  features: string[];
  isCurrent?: boolean;
  isPopular?: boolean;
}
