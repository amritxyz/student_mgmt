import Navbar from "../components/Navbar";
import ss from "../assets/ss.png"

export default function Hero() {
  return (
    <>
      <Navbar />
      <section className="flex w-full bg-current/5">
        <div className="flex items-center w-[50%] justify-center h-screen">
          Student Management System
        </div>
        <div className="flex items-center justify-center w-[50%] h-screen">
          <img src={ss} alt="" className="w-2xl"/>
        </div>
      </section>
    </>
  );
}
