import AdminNavbar from "./AdminNavbar";
import Students from "./Students.jsx"

export default function AdminDashboard() {
  return (
    <>
      <div className="flex h-screen bg-gray-50">
        <AdminNavbar />

        < main className="flex-1 overflow-auto" >
          <div className="p-8">
            <h2 className="text-3xl font-bold text-slate-900">Student Management System</h2>
            <p className="text-slate-600 mt-2">AdminDashboard.</p>
          </div>
        </main >
      </div>
    </>
  );
}
