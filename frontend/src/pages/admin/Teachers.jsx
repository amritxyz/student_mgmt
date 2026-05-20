import React from "react";
import AdminNavbar from "./AdminNavbar";

export default function Teachers() {
  const [teacher, set_teacher] = React.useState([]);
  const [loading, set_loading] = React.useState(true);

  const api_url = import.meta.env.VITE_API_URL;

  React.useEffect(() => {
    async function fetch_teachers() {
      try {
        const res = await fetch(`${api_url}/api/teachers`, {
          method: "GET",
          headers: {
            "Content-Type": "application/json"
          }
        });

        if (!res.ok) {
          throw new Error("Error fetching teachers.");
        }

        const data = await res.json();
        set_teacher(data || []);
      } catch (err) {
        console.error(err.message);
      } finally {
        set_loading(false);
      }
    }

    fetch_teachers();
  }, [api_url]);

  return (
    <div className="flex h-screen bg-gray-50">
      <AdminNavbar />

      <main className="flex-1 overflow-auto p-8">

        <h2 className="text-3xl font-bold text-slate-900">
          Teachers
        </h2>

        <p className="text-slate-600 mt-2">
          This is Teachers component.
        </p>

        {loading ? (
          <p>Loading...</p>
        ) : (
          <ul className="mt-4 space-y-2">
            {teacher.map((t) => (
              <li
                key={t.teacher_id || t.id}
                className="p-3 bg-white rounded shadow"
              >
                <p className="font-semibold">
                  {t.user_name}
                </p>
                <p className="text-sm text-slate-600">
                  {t.email}
                </p>
              </li>
            ))}
          </ul>
        )}

      </main>
    </div>
  );
}
