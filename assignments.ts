
import api from "@/shared/api/client";

export interface Assignment {
  id: number;
  course: string;
  module: string;
  description: string;
  issuedDate: string;
  deadline: string;
  isSubmitted: boolean;
}

export async function fetchAssignments(): Promise<Assignment[]> {
  const response = await api.get("/api/assignments");
  return response.data;
}

export async function fetchAssignment(
  id: number
): Promise<Assignment> {
  const response = await api.get(`/api/assignments/${id}`);
  return response.data;
}

export async function updateAssignmentStatus({
  id,
  isSubmitted,
}: {
  id: number;
  isSubmitted: boolean;
}): Promise<Assignment> {
  const response = await api.patch(
    `/api/assignments/${id}`,
    { isSubmitted }
  );

  return response.data;
}
