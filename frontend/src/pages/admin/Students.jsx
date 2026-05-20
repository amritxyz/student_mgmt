import { useEffect, useState } from "react";
import AdminNavbar from "./AdminNavbar";

export default function Students() {
  const [students, set_students] = useState([]);
  const [loading, set_loading] = useState(true);

  const api_url = import.meta.env.VITE_API_URL;

  useEffect(() => {
    async function fetch_students() {
      try {
        const res = await fetch(`${api_url}/api/students`, {
          method: "GET",
          headers: { "Content-Type": "application/json" },
        });

        if (!res.ok) {
          throw new Error("Failed to fetch students");
        }

        const data = await res.json();
        set_students(data || []);
      } catch (err) {
        console.error(err.message);
      } finally {
        set_loading(false);
      }
    }

    fetch_students();
  }, [api_url]);

  return (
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

        {loading ? (
          <p>Loading...</p>
        ) : (
          <ul className="mt-4 space-y-2">
            {students.map((s) => (
              <li
                key={s.id || t.id}
                className="p-3 bg-white rounded shadow"
              >
                <p className="font-semibold">
                  {s.user_name}
                </p>
                <p className="text-sm text-slate-600">
                  {s.email}
                </p>
              </li>
            ))}
          </ul>
        )}
        </div>
      </main>
    </div>
  );
}
