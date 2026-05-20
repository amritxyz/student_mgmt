import React from "react";
import AdminNavbar from "./AdminNavbar";
import { Trash } from "lucide-react";
import { ToastContainer, toast } from "react-toastify";

export default function Teachers() {
  const [loading, set_loading] = React.useState(true);
  const [show_all, set_show_all] = React.useState(false);

  const [data, set_data] = React.useState([]);
  const [page, set_page] = React.useState(1);
  const [search, set_search] = React.useState("");

  const api_url = import.meta.env.VITE_API_URL;

  React.useEffect(() => {
    async function fetch_teachers() {
      set_loading(true);
      const url = show_all
        ? `${api_url}/api/teachers/all`
        : `${api_url}/api/teachers?page=${page}&search=${search}`
      try {
        const res = await fetch(url, {
          method: "GET",
          headers: {
            "Content-Type": "application/json"
          }
        });

        if (!res.ok) {
          throw new Error("Error fetching teachers.");
        }

        const json = await res.json();
        set_data(Array.isArray(json) ? json : json.data || []);
      } catch (err) {
        toast.error("Error fetching teachers.");
        console.error(err.message);
      } finally {
        set_loading(false);
      }
    }

    fetch_teachers();
  }, [api_url, page, search, show_all]);

  async function delete_teacher(id) {
    try {
      const res = await fetch(`${api_url}/api/teachers/${id}`, {
        method: "DELETE"
      });

      if (!res.ok) throw new Error("Delete failed");

      toast.success(`Deleted teacher with id: ${id}.`);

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

          <div className="mt-4 flex items-center gap-10">
            <input
              type="text"
              placeholder="Search teachers..."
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
              {data.map((t, index) => (
                <li
                  key={t.teacher_id || t.id}
                  className="p-3 bg-white rounded shadow flex justify-between items-center"
                >
                    <div className="gap-5 flex items-center font-semibold">
                      <span>
                        {index + 1}.
                      </span>
                      <div>
                        <p className="font-semibold">
                          {t.user_name}
                        </p>

                        <p className="text-sm text-slate-600">
                          {t.email}
                        </p>
                      </div>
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
