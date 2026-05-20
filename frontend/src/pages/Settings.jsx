import AdminNavbar from "./admin/AdminNavbar";

export default function Settings() {
  return (
    <>
      <div className="flex h-screen bg-gray-50">
        <AdminNavbar />

        {/* Main Content */}
        < main className="flex-1 overflow-auto" >
          <div className="p-8">
            <h2 className="text-3xl font-bold text-slate-900">Student Management System</h2>
            <p className="text-slate-600 mt-2">This is Settings component.</p>
          </div>
        </main >
      </div>
    </>
  );
}
