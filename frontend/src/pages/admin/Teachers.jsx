import React from "react";
import AdminNavbar from "./AdminNavbar";
import { Trash } from "lucide-react";
import { ToastContainer, toast } from "react-toastify";

export default function Teachers() {
  const [loading, set_loading] = React.useState(true);

  const [data, set_data] = React.useState([]);
  const [page, set_page] = React.useState(1);
  const [search, set_search] = React.useState("");

  const api_url = import.meta.env.VITE_API_URL;

  React.useEffect(() => {
    async function fetch_teachers() {
      set_loading(true);
      try {
        const res = await fetch(`${api_url}/api/teachers?page=${page}&search=${search}`, {
          method: "GET",
          headers: {
            "Content-Type": "application/json"
          }
        });

        if (!res.ok) {
          throw new Error("Error fetching teachers.");
        }

        const json = await res.json();
        set_data(json.data || []);
      } catch (err) {
        toast.error("Error fetching teachers.");
        console.error(err.message);
      } finally {
        set_loading(false);
      }
    }

    fetch_teachers();
  }, [api_url, page, search]);

  async function delete_teacher(id) {
    try {
      const res = await fetch(`${api_url}/api/teachers/${id}`, {
        method: "DELETE"
      });

      if (!res.ok) throw new Error("Delete failed");

      toast.success("Successfully deleted teacher.")

      set_data((prev) =>
        prev.filter((t) => t.teacher_id !== id)
      );

    } catch (err) {
      console.error(err.message);
    }
  }

  return (
    <>
      <div className="flex h-screen bg-gray-50">
        <AdminNavbar />

        <main className="flex-1 overflow-auto p-8">

          <h2 className="text-3xl font-bold text-slate-900">
            Teachers
          </h2>

          <p className="text-slate-600 mt-2">
            This is Teachers component.
          </p>

          <input
            type="text"
            placeholder="Search teachers..."
            value={search}
            onChange={(e) => set_search(e.target.value)}
            className="mt-4 p-2 border rounded w-64"
          />

          {loading ? (
            <p>Loading...</p>
          ) : (
            <ul className="mt-4 space-y-2">
              {data.map((t) => (
                <li
                  key={t.teacher_id || t.id}
                  className="p-3 bg-white rounded shadow flex justify-between items-center"
                >
                  <div>
                    <p className="font-semibold">{t.user_name}</p>
                    <p className="text-sm text-slate-600">{t.email}</p>
                  </div>

                  <Trash
                    size={20}
                    onClick={() => delete_teacher(t.teacher_id)}
                    className="text-red-600 hover:underline hover:cursor-pointer"
                  />
                </li>
              ))}
            </ul>
          )}
        </main>
      </div>
      <ToastContainer />
    </>
  );
}
