import { useState, useEffect } from "react";
import AdminNavbar from "./AdminNavbar";
import { Check, X } from "lucide-react";
import { toast, ToastContainer } from "react-toastify";

export default function Reports() {
  const api_url = import.meta.env.VITE_API_URL;

  const [students, set_students] = useState([]);
  const [teachers, set_teachers] = useState([]);
  const [loading, set_loading] = useState(true);
  const [error, set_error] = useState(null);

  const [is_approved, set_is_approved] = useState(false);
  const [search, set_search] = useState("");

  const [see_all_students, set_see_all_students] = useState(false);
  const [see_all_teachers, set_see_all_teachers] = useState(false);

  /* Fetch Students */
  useEffect(() => {
    async function fetchStudents() {
      set_loading(true);
      try {
        const res = await fetch(`${api_url}/api/users/student?is_approved=${is_approved}&search=${search}`, {
          method: "GET",
          headers: { "Content-Type": "application/json" },
        });

        if (!res.ok) throw new Error("Failed to fetch students");
        const data = await res.json();
        set_students(Array.isArray(data) ? data : data.data || []);
      } catch (err) {
        console.error(err);
        set_error(err.message);
      } finally {
        set_loading(false);
      }
    }
    fetchStudents();
  }, [api_url]);

  /* Fetch Teachers */
  useEffect(() => {
    async function fetchTeachers() {
      try {
        const res = await fetch(`${api_url}/api/users/teacher?is_approved=${is_approved}&search=${search}`, {
          method: "GET",
          headers: { "Content-Type": "application/json" },
        });

        if (!res.ok) throw new Error("Failed to fetch teachers");
        const data = await res.json();
        set_teachers(Array.isArray(data) ? data : data.data || []);
      } catch (err) {
        console.error(err);
        set_error(err.message);
      }
    }
    fetchTeachers();
  }, [api_url]);

  async function handle_approve(id, role) {
    /* TODO Call approve API here */
    const res = await fetch(`${api_url}/api/users/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id: id, role: role, is_approved: true})
    })
    if (!res.ok) throw new Error("Error deleting user");
    toast.success(`Approving ${role} ID: ${id}`);

    if (role === "student") {
      set_students(prev => prev.filter(s => s.id !== id));
    } else {
      set_teachers(prev => prev.filter(t => t.id !== id));
    }
  };

  async function handle_delete(id, role) {
    /* TODO class delete api */
    // const res = await fetch(`${api_url}/api/users`, {
    //   method: "DELETE"
    // })
    //
    // if (!res.ok) {
    //   throw new Error("Error deleting unapproved user.");
    // }
    toast.success(`Deleting ${role} ID: ${id}`);

    if (role === "student") {
      set_students(prev => prev.filter(s => s.id !== id));
    } else {
      set_teachers(prev => prev.filter(t => t.id !== id));
    }
  }

  /* Limit displayed items */
  const displayedStudents = see_all_students ? students : students.slice(0, 5);
  const displayedTeachers = see_all_teachers ? teachers : teachers.slice(0, 5);

  if (loading) return <div className="p-8 text-center">Loading pending approvals...</div>;
  if (error) return <div className="p-8 text-red-600 text-center">Error: {error}</div>;

  return (
    <>
      <div className="flex h-screen bg-gray-50">
        <AdminNavbar />

        <main className="flex-1 overflow-auto">
          <div className="p-8">
            <h2 className="text-3xl font-bold text-slate-900">Approve Users</h2>
            <p className="text-slate-600 mt-2">Review and approve pending students and teachers.</p>

            {/* STUDENTS SECTION */}
            <div className="mt-10">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-xl font-semibold text-gray-800">
                  Pending Students ({students.length})
                </h3>
                {students.length > 5 && (
                  <button
                    onClick={() => set_see_all_students(!see_all_students)}
                    className="text-blue-600 hover:text-blue-700 font-medium hover:underline"
                  >
                    {see_all_students ? "See Less" : "See All"}
                  </button>
                )}
              </div>

              <ul className="space-y-3">
                {displayedStudents.map((s, index) => (
                  <li
                    key={s.id}
                    className="p-4 bg-white rounded-xl shadow-sm flex justify-between items-center hover:shadow-md transition-all"
                  >
                    <div className="flex items-center gap-4">
                      <span className="text-slate-400 font-medium w-6">{index + 1}.</span>
                      <div>
                        <p className="font-semibold text-gray-800">{s.user_name}</p>
                        <p className="text-sm text-slate-600">{s.email}</p>
                      </div>
                    </div>

                    <div className="flex gap-4">
                      <button onClick={() => handle_delete(s.id, "student")}
                        className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors">
                        <X size={22} />
                      </button>
                      <button onClick={() => handle_approve(s.id, "student")}
                        className="p-2 text-green-600 hover:bg-green-50 rounded-lg transition-colors">
                        <Check size={22} />
                      </button>
                    </div>
                  </li>
                ))}
              </ul>

              {students.length === 0 && <p className="text-slate-500 italic">No pending students.</p>}
            </div>

            {/* TEACHERS SECTION */}
            <div className="mt-12">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-xl font-semibold text-gray-800">
                  Pending Teachers ({teachers.length})
                </h3>
                {teachers.length > 5 && (
                  <button
                    onClick={() => set_see_all_teachers(!see_all_teachers)}
                    className="text-blue-600 hover:text-blue-700 font-medium hover:underline"
                  >
                    {see_all_teachers ? "See Less" : "See All"}
                  </button>
                )}
              </div>

              <ul className="space-y-3">
                {displayedTeachers.map((t, index) => (
                  <li
                    key={t.id}
                    className="p-4 bg-white rounded-xl shadow-sm flex justify-between items-center hover:shadow-md transition-all"
                  >
                    <div className="flex items-center gap-4">
                      <span className="text-slate-400 font-medium w-6">{index + 1}.</span>
                      <div>
                        <p className="font-semibold text-gray-800">{t.user_name}</p>
                        <p className="text-sm text-slate-600">{t.email}</p>
                      </div>
                    </div>

                    <div className="flex gap-4">
                      <button onClick={() => handle_delete(t.id, "teacher")}
                        className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors">
                        <X size={22} />
                      </button>
                      <button onClick={() => handle_approve(t.id, "teacher")}
                        className="p-2 text-green-600 hover:bg-green-50 rounded-lg transition-colors">
                        <Check size={22} />
                      </button>
                    </div>
                  </li>
                ))}
              </ul>

              {teachers.length === 0 && <p className="text-slate-500 italic">No pending teachers.</p>}
            </div>
          </div>
        </main>
      </div>
      <ToastContainer />
    </>
  );
}
