import { useEffect, useState } from "react";
import AdminNavbar from "./AdminNavbar";
import { Trash } from "lucide-react";
import { toast, ToastContainer } from "react-toastify";

export default function Students() {
  const [search, set_search] = useState("");
  const [page, set_page] = useState(1);
  const [show_all, set_show_all] = useState(false);
  const [show_approved, set_show_approved] = useState(false);
  const [is_approved, set_is_approved] = useState(true);

  const [students, set_students] = useState([]);
  const [loading, set_loading] = useState(true);

  const api_url = import.meta.env.VITE_API_URL;

  useEffect(() => {
    set_loading(true);
    async function fetch_students() {
      const url = show_all
        ? `${api_url}/api/users/student?is_approved=${is_approved}&search=${search}`
        : `${api_url}/api/users/student?is_approved=${is_approved}&page=${page}&search=${search}`
      try {
        const res = await fetch(url, {
          method: "GET",
          headers: { "Content-Type": "application/json" },
        });

        if (!res.ok) {
          throw new Error("Failed to fetch students");
        }

        const json = await res.json();
        set_students(Array.isArray(json) ? json : json.data || []);
      } catch (err) {
        console.error(err.message);
      } finally {
        set_loading(false);
      }
    }

    fetch_students();
  }, [api_url, search, page, show_all]);

  async function delete_student(id) {
    try {
      const res = await fetch(`${api_url}/api/students/${id}`, {
        method: "DELETE"
      });

      if (!res.ok) throw new Error("Failed to delete student");

      toast.success(`Deleted student with id: ${id}.`);

      set_students((prev) =>
        prev.filter((s) => s.id !== id)
      );
    } catch (err) {
      console.error(err.message);
    }
  }

  return (
    <>
      <div className="flex h-screen bg-gray-50">
        <AdminNavbar />

        <main className="flex-1 overflow-auto">
          <div className="p-8">
            <h2 className="text-3xl font-bold text-slate-900">
              Students
            </h2>

            <p className="text-slate-600 mt-2">
              This is Students component.
            </p>

            <div className="mt-4 flex items-center gap-10">
              <input
                type="text"
                placeholder="Search students..."
                value={search}
                onChange={(e) => set_search(e.target.value)}
              className="p-2 border rounded w-64 ring-0 outline-1 outline-gray-400 focus:outline-gray-700"
              />
              <button
                onClick={() => {
                  set_show_all((prev) => !prev);
                  set_page(1);
                }}
                className="text-blue-900 hover:underline cursor-pointer"
              >
                {show_all ? "See less" : "See all"}
              </button>
            </div>

            {loading ? (
              <p>Loading...</p>
            ) : (
              <ul className="mt-4 space-y-2">
                {students.map((s, index) => (
                  <li
                    key={s.id}
                    className="p-3 bg-white rounded shadow flex justify-between items-center"
                  >
                    <div className="gap-5 flex items-center font-semibold">
                      <span>
                        {index + 1}.
                      </span>
                      <div>
                        <p className="font-semibold">
                          {s.user_name}
                        </p>

                        <p className="text-sm text-slate-600">
                          {s.email}
                        </p>
                      </div>
                    </div>
                  <span>
                  {s.is_approved ? "Approved" : "Not Approved"}
                  </span>

                    <Trash
                      size={20}
                      onClick={() => delete_student(s.id)}
                      className="text-red-600 hover:cursor-pointer"
                    />
                  </li>
                ))}
              </ul>
            )}
          </div>
        </main>
      </div>
      <ToastContainer />
    </>
  );
}
