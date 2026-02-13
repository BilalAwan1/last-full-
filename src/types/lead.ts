export type LeadStatus = "New" | "Contacted" | "Qualified" | "Closed";

export interface Lead {
  id: string;
  fullName: string;
  email: string;
  phone: string;
  status: LeadStatus;
  source: string;
  createdAt: string;
}

export const LEAD_SOURCES = ["Website", "Referral", "LinkedIn", "Cold Call", "Advertisement", "Other"] as const;

export const SAMPLE_LEADS: Lead[] = [
  { id: "1", fullName: "Alice Johnson", email: "alice@example.com", phone: "+1 555-0101", status: "New", source: "Website", createdAt: "2026-02-10" },
  { id: "2", fullName: "Bob Smith", email: "bob@example.com", phone: "+1 555-0102", status: "Contacted", source: "Referral", createdAt: "2026-02-09" },
  { id: "3", fullName: "Carol Davis", email: "carol@example.com", phone: "+1 555-0103", status: "Qualified", source: "LinkedIn", createdAt: "2026-02-08" },
  { id: "4", fullName: "Dan Wilson", email: "dan@example.com", phone: "+1 555-0104", status: "Closed", source: "Cold Call", createdAt: "2026-02-07" },
  { id: "5", fullName: "Eva Martinez", email: "eva@example.com", phone: "+1 555-0105", status: "New", source: "Advertisement", createdAt: "2026-02-06" },
  { id: "6", fullName: "Frank Lee", email: "frank@example.com", phone: "+1 555-0106", status: "Contacted", source: "Website", createdAt: "2026-02-05" },
  { id: "7", fullName: "Grace Kim", email: "grace@example.com", phone: "+1 555-0107", status: "Qualified", source: "Referral", createdAt: "2026-02-04" },
  { id: "8", fullName: "Henry Brown", email: "henry@example.com", phone: "+1 555-0108", status: "New", source: "LinkedIn", createdAt: "2026-02-03" },
];
