
import { useState } from "react";

import {
  useQuery,
  useMutation,
  useQueryClient,
} from "@tanstack/react-query";

import {
  fetchAssignments,
  fetchAssignment,
  updateAssignmentStatus,
} from "@/data/assignments";

import { AssignmentCard } from "./AssignmentCard";
import { AssignmentDetails } from "./AssignmentDetails";

export function AssignmentsSection() {
  const [selectedId, setSelectedId] =
    useState<number | null>(null);

  const queryClient = useQueryClient();

  const assignmentsQuery = useQuery({
    queryKey: ["assignments"],
    queryFn: fetchAssignments,
  });

  const assignmentQuery = useQuery({
    queryKey: ["assignment", selectedId],
    queryFn: () => fetchAssignment(selectedId!),
    enabled: selectedId !== null,
  });

  const mutation = useMutation({
    mutationFn: updateAssignmentStatus,

    onSuccess: (updatedAssignment) => {
      queryClient.setQueryData(
        ["assignment", updatedAssignment.id],
        updatedAssignment
      );

      queryClient.invalidateQueries({
        queryKey: ["assignments"],
      });
    },
  });

  if (assignmentsQuery.isPending) {
    return <p>Завантаження завдань...</p>;
  }

  if (assignmentsQuery.isError) {
    return <p>Не вдалося завантажити завдання</p>;
  }

  return (
    <div className="p-4 flex flex-col gap-4">
      <div className="flex flex-col gap-2">
        {assignmentsQuery.data.map((assignment) => (
          <AssignmentCard
            key={assignment.id}
            course={assignment.course}
            issuedDate={assignment.issuedDate}
            onClick={() => setSelectedId(assignment.id)}
          />
        ))}
      </div>

      {assignmentQuery.isFetching && (
        <p>Завантаження...</p>
      )}

      {assignmentQuery.isError && (
        <p className="text-red-500">
          Не вдалося завантажити завдання
        </p>
      )}

      {assignmentQuery.data && (
        <AssignmentDetails
          assignment={assignmentQuery.data}
          isUpdating={mutation.isPending}
          onToggleStatus={() => {
            const assignment = assignmentQuery.data;

            if (!assignment) return;

            mutation.mutate({
              id: assignment.id,
              isSubmitted: !assignment.isSubmitted,
            });
          }}
        />
      )}

      {mutation.isError && (
        <p className="text-red-500">
          Не вдалося змінити статус
        </p>
      )}
    </div>
  );
}
