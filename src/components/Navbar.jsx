import { useState } from "react";
import { Menu, User, Search } from "lucide-react";
import logo from "../assets/logo.svg";

const links = ["Home", "Service", "Agents", "Contact"];

function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="relative z-20 mx-auto flex w-full max-w-[1440px] items-center justify-between px-6 py-8 md:px-12 lg:px-[104px]">
      <img src={logo} alt="Dwello" className="w-24" />

      <ul
        className={`${open ? "flex" : "hidden"} absolute left-0 top-full w-full flex-col items-center gap-6 bg-[#FFF7F2] py-6 md:static md:flex md:w-auto md:flex-row md:gap-8 md:bg-transparent md:py-0 lg:gap-16}`}
      >
        {links.map((link) => (
          <li key={link}>
            <a href="#" className="font-semibold text-[#2C1B13] hover:opacity-70">
              {link}
            </a>
          </li>
        ))}
      </ul>

      <div className="flex items-center gap-6 text-[#2C1B13]">
        <button aria-label="Search"><Search className="h-6 w-6" /></button>
        <button aria-label="Account"><User className="h-6 w-6" /></button>
        <button className="hidden h-[52px] w-[140px] rounded-md bg-[#2C1B13] font-semibold cursor-pointer hover:bg-[#4A3126] text-white lg:block">
          Sign up
        </button>
        <button aria-label="Menu" className="md:hidden" onClick={() => setOpen(!open)}>
          <Menu size={27} />
        </button>
      </div>
    </nav>
  );
}

export default Navbar;