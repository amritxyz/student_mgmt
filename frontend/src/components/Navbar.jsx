import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <>
      <div className="bg-current/20 h-10 w-full flex justify-between items-center px-10">
        <div className="hover:cursor-pointer hover:underline">
          Student MGMT
        </div>
        <div className="">
          <ul className="flex items-center gap-4 hover:cursor-pointer">
            <Link to="/login" className="hover:underline">Login</Link>
            <Link to="/signup" className="hover:underline">Signup</Link>
          </ul>
        </div>
      </div>
    </>
  );
}
