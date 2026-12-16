
import clsx from "clsx";
import type { Assignment } from "@/data/assignments";

interface AssignmentDetailsProps {
  assignment: Assignment;
  isUpdating: boolean;
  onToggleStatus: () => void;
}

export function AssignmentDetails({
  assignment,
  isUpdating,
  onToggleStatus,
}: AssignmentDetailsProps) {
  return (
    <div className="border rounded-lg bg-white text-gray-800 p-5 flex flex-col gap-2">
      <h3 className="font-bold text-xl">
        {assignment.course}
      </h3>

      <p>Модуль: {assignment.module}</p>

      <p>Опис: {assignment.description}</p>

      <p>Дата видачі: {assignment.issuedDate}</p>

      <p>Дедлайн: {assignment.deadline}</p>

      <p
        className={clsx(
          "font-bold",
          assignment.isSubmitted
            ? "text-green-600"
            : "text-orange-600"
        )}
      >
        Статус: {assignment.isSubmitted ? "Здано" : "Не здано"}
      </p>

      <button
        type="button"
        disabled={isUpdating}
        onClick={onToggleStatus}
        className={clsx(
          "px-4 py-2 rounded text-white disabled:opacity-50",
          assignment.isSubmitted
            ? "bg-orange-500"
            : "bg-green-600"
        )}
      >
        {isUpdating
          ? "Збереження..."
          : assignment.isSubmitted
            ? "Скасувати здачу"
            : "Здати завдання"}
      </button>
    </div>
  );
}
