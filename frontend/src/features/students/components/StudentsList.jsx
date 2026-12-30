import { useState } from "react";

export default function StudentsList({
  students,
  search,
  onSearchChange,
  loading,
  error,
  onEdit,
  onDelete,
  onAddClick,
}) {
  const [studentToDelete, setStudentToDelete] = useState(null);

  const handleDeleteClick = (student) => {
    setStudentToDelete(student);
  };

  const confirmDelete = () => {
    onDelete(studentToDelete.id);
    setStudentToDelete(null);
  };

  return (
    <div className="flex min-h-full w-full flex-col">
      {/* Top Bar */}
      <div className="flex flex-col gap-3 border-b border-border px-6 py-4 sm:flex-row sm:items-center sm:justify-between md:px-8">
        <div className="relative w-full sm:max-w-sm">
          <svg
            className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-muted"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            aria-hidden="true"
          >
            <circle cx="11" cy="11" r="7" />
            <path d="m20 20-3.5-3.5" strokeLinecap="round" />
          </svg>
          <input
            type="search"
            aria-label="Search students"
            value={search}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Search by ID or name"
            className="h-11 w-full rounded-lg border border-border bg-surface pr-3.5 pl-10 text-base text-ink placeholder-muted transition-colors focus:border-accent focus-visible:outline-2 focus-visible:outline-offset-0 focus-visible:outline-accent"
          />
        </div>

        <button
          type="button"
          onClick={onAddClick}
          className="inline-flex h-11 shrink-0 items-center justify-center rounded-lg bg-accent px-4 text-sm font-medium text-white transition-colors hover:bg-accent-hover cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
        >
          Add student
        </button>
      </div>

      {error && (
        <p
          role="alert"
          className="border-b border-danger/20 bg-danger-soft px-6 py-3 text-sm text-danger md:px-8"
        >
          {error}
        </p>
      )}

      {/* Full-Width Table */}
      <div className="w-full flex-1 overflow-x-auto">
        {loading ? (
          <p className="px-6 py-12 text-sm text-muted md:px-8">Loading...</p>
        ) : students.length === 0 ? (
          <div className="px-6 py-12 md:px-8">
            <p className="text-base text-muted">No students found.</p>
            {!search && (
              <button
                type="button"
                onClick={onAddClick}
                className="mt-3 inline-flex h-11 items-center rounded-lg bg-accent px-4 text-sm font-medium text-white transition-colors hover:bg-accent-hover cursor-pointer"
              >
                Add student
              </button>
            )}
          </div>
        ) : (
          <table className="w-full border-collapse text-left">
            <thead>
              <tr className="border-b border-border bg-bg text-sm font-medium text-muted">
                <th className="px-6 py-3.5 md:px-8">Student ID</th>
                <th className="px-6 py-3.5">Full name</th>
                <th className="px-6 py-3.5">Grade</th>
                <th className="px-6 py-3.5 text-right md:px-8">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border text-base">
              {students.map((student) => {
                const hasGrade =
                  student.grade !== null && student.grade !== undefined;

                return (
                  <tr
                    key={student.id}
                    className="transition-colors hover:bg-bg/60"
                  >
                    <td className="px-6 py-3.5 font-medium tabular-nums text-ink md:px-8">
                      {student.student_code}
                    </td>
                    <td className="px-6 py-3.5 text-ink">
                      {student.full_name}
                    </td>
                    <td className="px-6 py-3.5 tabular-nums">
                      {hasGrade ? (
                        <span className="font-medium text-ink">
                          {student.grade}
                        </span>
                      ) : (
                        <span className="text-sm text-muted">Not graded</span>
                      )}
                    </td>
                    <td className="px-6 py-2.5 text-right md:px-8">
                      <div className="inline-flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => onEdit(student)}
                          className="h-11 rounded-lg border border-border bg-surface px-4 text-sm font-medium text-ink transition-colors hover:bg-bg cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                        >
                          Edit
                        </button>
                        <button
                          type="button"
                          onClick={() => handleDeleteClick(student)}
                          className="h-11 rounded-lg border border-danger/25 bg-surface px-4 text-sm font-medium text-danger transition-colors hover:bg-danger-soft cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-danger"
                        >
                          Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        )}
      </div>

      {/* Delete Confirmation */}
      {studentToDelete && (
        <div
          role="alertdialog"
          aria-modal="true"
          aria-labelledby="delete-dialog-title"
          onClick={() => setStudentToDelete(null)}
          onKeyDown={(e) => e.key === "Escape" && setStudentToDelete(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-ink/30 p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-sm rounded-xl border border-border bg-surface p-6"
          >
            <h2
              id="delete-dialog-title"
              className="text-base font-semibold text-ink"
            >
              Delete {studentToDelete.full_name}?
            </h2>
            <p className="mt-1 text-sm tabular-nums text-muted">
              ID {studentToDelete.student_code}
            </p>

            <div className="mt-5 flex items-center justify-end gap-2">
              <button
                type="button"
                onClick={() => setStudentToDelete(null)}
                className="h-11 rounded-lg border border-border bg-surface px-4 text-sm font-medium text-ink transition-colors hover:bg-bg cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
              >
                Cancel
              </button>
              <button
                type="button"
                autoFocus
                onClick={confirmDelete}
                className="h-11 rounded-lg bg-danger px-4 text-sm font-medium text-white transition-colors hover:opacity-90 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-danger"
              >
                Yes, delete
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
