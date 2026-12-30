import { useEffect, useState } from "react";
import {
  getStudents,
  createStudent,
  updateStudent,
  deleteStudent,
} from "../../api";

import StudentsList from "./components/StudentsList";
import AddStudent from "./components/AddStudent";
import EditStudent from "./components/EditStudent";

export default function Students() {
  const [activeTab, setActiveTab] = useState("list");
  const [students, setStudents] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [listError, setListError] = useState("");
  const [editingStudent, setEditingStudent] = useState(null);

  const reloadStudents = async (term = search) => {
    try {
      const data = await getStudents(term);
      setStudents(data);
      setListError("");
    } catch {
      setListError("Could not load students.");
    }
  };

  useEffect(() => {
    let active = true;
    getStudents(search)
      .then((data) => {
        if (active) {
          setStudents(data);
          setListError("");
        }
      })
      .catch(() => {
        if (active) setListError("Could not load students.");
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [search]);

  const handleCreate = async (studentData) => {
    await createStudent(studentData);
    await reloadStudents();
    setActiveTab("list");
  };

  // Copy the whole student object and open the Edit tab
  const handleEditClick = (student) => {
    setEditingStudent({ ...student });
    setActiveTab("edit");
  };

  const handleUpdate = async (id, studentData) => {
    await updateStudent(id, studentData);
    await reloadStudents();
    setEditingStudent(null);
    setActiveTab("list");
  };

  const handleDelete = async (id) => {
    try {
      await deleteStudent(id);
      if (editingStudent?.id === id) setEditingStudent(null);
      await reloadStudents();
    } catch (err) {
      setListError(err?.response?.data?.message || "Could not delete student.");
    }
  };

  const navClass = (tab) =>
    `flex min-h-11 items-center justify-between gap-3 rounded-lg px-3.5 text-sm font-medium transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent ${
      activeTab === tab
        ? "bg-accent-soft text-accent"
        : "text-muted hover:bg-surface hover:text-ink"
    }`;

  return (
    <div className="flex min-h-screen w-full flex-col bg-surface md:flex-row">
      {/* Left Navigation Rail */}
      <aside className="flex w-full shrink-0 flex-col border-b border-border bg-bg px-4 py-4 md:w-60 md:border-r md:border-b-0 md:px-4 md:py-6">
        <div className="mb-4 px-2 md:mb-6">
          <h1 className="text-lg font-semibold tracking-tight text-ink">
            Students
          </h1>
        </div>

        <nav
          aria-label="Student views"
          className="flex flex-row gap-2 overflow-x-auto md:flex-col md:gap-1"
        >
          <button
            type="button"
            onClick={() => setActiveTab("list")}
            aria-current={activeTab === "list" ? "page" : undefined}
            className={navClass("list")}
          >
            <span className="flex items-center gap-2.5">
              <svg
                className="h-4 w-4 shrink-0"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                aria-hidden="true"
              >
                <path d="M4 6h16M4 12h16M4 18h16" strokeLinecap="round" />
              </svg>
              <span>List</span>
            </span>
            <span className="tabular-nums text-xs text-muted">
              {students.length}
            </span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab("add")}
            aria-current={activeTab === "add" ? "page" : undefined}
            className={navClass("add")}
          >
            <span className="flex items-center gap-2.5">
              <svg
                className="h-4 w-4 shrink-0"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                aria-hidden="true"
              >
                <path d="M12 5v14M5 12h14" strokeLinecap="round" />
              </svg>
              <span>Add student</span>
            </span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab("edit")}
            aria-current={activeTab === "edit" ? "page" : undefined}
            className={navClass("edit")}
          >
            <span className="flex items-center gap-2.5">
              <svg
                className="h-4 w-4 shrink-0"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                aria-hidden="true"
              >
                <path
                  d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              <span>
                {editingStudent ? `Edit ${editingStudent.student_code}` : "Edit"}
              </span>
            </span>
          </button>
        </nav>
      </aside>

      {/* Fullscreen Main Workspace (one active tab at a time) */}
      <main className="flex-1 bg-surface">
        {activeTab === "list" && (
          <StudentsList
            students={students}
            search={search}
            onSearchChange={setSearch}
            loading={loading}
            error={listError}
            onEdit={handleEditClick}
            onDelete={handleDelete}
            onAddClick={() => setActiveTab("add")}
          />
        )}

        {activeTab === "add" && (
          <AddStudent
            onCreate={handleCreate}
            onCancel={() => setActiveTab("list")}
          />
        )}

        {activeTab === "edit" && (
          <EditStudent
            key={editingStudent?.id ?? "none"}
            student={editingStudent}
            onUpdate={handleUpdate}
            onCancel={() => {
              setEditingStudent(null);
              setActiveTab("list");
            }}
          />
        )}
      </main>
    </div>
  );
}
