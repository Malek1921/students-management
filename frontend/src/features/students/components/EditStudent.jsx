import { useState } from "react";

export default function EditStudent({ student, onUpdate, onCancel }) {
  const [studentCode, setStudentCode] = useState(
    student ? String(student.student_code ?? "") : ""
  );
  const [fullName, setFullName] = useState(student?.full_name ?? "");
  const [grade, setGrade] = useState(
    student?.grade !== null && student?.grade !== undefined
      ? String(student.grade)
      : ""
  );
  const [errors, setErrors] = useState({});

  if (!student) {
    return (
      <div className="px-6 py-12 md:px-8">
        <p className="text-base text-muted">
          Choose a student from the list to edit.
        </p>
        <button
          type="button"
          onClick={onCancel}
          className="mt-4 h-11 rounded-lg bg-accent px-4 text-sm font-medium text-white hover:bg-accent-hover cursor-pointer"
        >
          View list
        </button>
      </div>
    );
  }

  const validate = () => {
    const next = {};

    if (!/^\d{5}$/.test(studentCode.trim())) {
      next.student_code = "Enter a 5-digit number.";
    }
    if (fullName.trim().length < 2) {
      next.full_name = "Enter at least 2 characters.";
    }
    if (grade !== "") {
      const num = Number(grade);
      if (Number.isNaN(num) || num < 0 || num > 100) {
        next.grade = "Enter a number between 0 and 100.";
      }
    }

    return next;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const nextErrors = validate();
    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    try {
      await onUpdate(student.id, {
        student_code: studentCode.trim(),
        full_name: fullName.trim(),
        grade: grade === "" ? null : Number(grade),
      });
    } catch (err) {
      const message = err?.response?.data?.message || "Could not save changes.";
      setErrors({ student_code: message });
    }
  };

  return (
    <div className="w-full">
      <div className="border-b border-border px-6 py-5 md:px-8">
        <h2 className="text-xl font-semibold text-ink">Edit student</h2>
      </div>

      <form
        onSubmit={handleSubmit}
        noValidate
        className="max-w-xl space-y-6 px-6 py-8 md:px-8"
      >
        <div>
          <label htmlFor="edit-id" className="mb-1.5 block text-sm font-medium text-ink">
            Student ID
          </label>
          <input
            id="edit-id"
            type="text"
            maxLength={5}
            value={studentCode}
            onChange={(e) => setStudentCode(e.target.value)}
            className="h-11 w-full rounded-lg border border-border bg-surface px-3.5 text-base tabular-nums text-ink focus:border-accent focus:outline-none"
          />
          {errors.student_code && (
            <p className="mt-1.5 text-sm text-danger">{errors.student_code}</p>
          )}
        </div>

        <div>
          <label htmlFor="edit-name" className="mb-1.5 block text-sm font-medium text-ink">
            Full name
          </label>
          <input
            id="edit-name"
            type="text"
            maxLength={100}
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            className="h-11 w-full rounded-lg border border-border bg-surface px-3.5 text-base text-ink focus:border-accent focus:outline-none"
          />
          {errors.full_name && (
            <p className="mt-1.5 text-sm text-danger">{errors.full_name}</p>
          )}
        </div>

        <div>
          <label htmlFor="edit-grade" className="mb-1.5 block text-sm font-medium text-ink">
            Grade (optional)
          </label>
          <input
            id="edit-grade"
            type="number"
            min={0}
            max={100}
            step="0.1"
            value={grade}
            onChange={(e) => setGrade(e.target.value)}
            placeholder="0 to 100"
            className="h-11 w-full rounded-lg border border-border bg-surface px-3.5 text-base tabular-nums text-ink placeholder-muted focus:border-accent focus:outline-none"
          />
          {errors.grade && (
            <p className="mt-1.5 text-sm text-danger">{errors.grade}</p>
          )}
        </div>

        <div className="flex items-center gap-3 pt-2">
          <button
            type="submit"
            className="h-11 rounded-lg bg-accent px-5 text-sm font-medium text-white hover:bg-accent-hover cursor-pointer"
          >
            Save changes
          </button>
          <button
            type="button"
            onClick={onCancel}
            className="h-11 rounded-lg border border-border bg-surface px-4 text-sm font-medium text-ink hover:bg-bg cursor-pointer"
          >
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
}
