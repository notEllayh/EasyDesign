import easydesignLogo from "../assets/images/EasyDesign-logo.png"
import { RiCloseLine } from "@remixicon/react";
import { RiMenuLine } from "@remixicon/react";
import { useState } from "react";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const toggleMenu = () => {
    setIsOpen(!isOpen);
  }; 

    return (
    <>
    <header>
    <nav className="flex px-4 justify-between items-center bg-[#111316] text-white border-b border-b-gray-600">
        <div id="navbar" className="flex items-center gap-2 p-4">
            <a href="index.html" className="cursor-pointer">
                <img src={easydesignLogo} alt="EasyDesign Logo" className="w-8"/>
                </a>
            <p className="font-bold text-[18px] cursor-pointer">EasyDesign Tech Ltd.</p>
        </div>

        <div>
            <ul className="hidden md:flex gap-6 p-4 text-gray-500 text-sm">
                <li className="hover:text-[#ef4343] transition duration-300"><a href="#about">About</a></li>
                <li className="hover:text-[#ef4343] transition duration-300"><a href="#services">Services</a></li>
                <li className="hover:text-[#ef4343] transition duration-300"><a href="#pricing">Pricing</a></li>
                <li className="hover:text-[#ef4343] transition duration-300"><a href="#contact">Contact</a></li>
            </ul>
        </div>

        <div className="lg:hidden" onClick={toggleMenu}>
            {!isOpen && (
                <div>
                <RiMenuLine className="w-6 h-6 text-white cursor-pointer" />
                </div> 
            )}

            {isOpen && (
                <div onClick={toggleMenu}>
                <RiCloseLine className="w-6 h-6 text-white cursor-pointer" />
                </div> 
            )}

            {isOpen ? (
        <aside className="sidebar fixed top-15 left-0 w-full bg-[#111316] shadow-2xl z-10">
            <div className="p-4">
            <ul className="flex flex-col gap-6 p-4 text-gray-500 text-sm">
                <a href="#about">About</a>
                <a href="#services">Services</a>
                <a href="#pricing">Pricing</a>
                <a href="#contact">Contact</a>
            </ul>

            <div>
                <button className="bg-[#ef4343] text-white w-full font-semibold rounded-lg p-1.5">Get Started</button>
            </div>
            </div>
        </aside>
            ) : null}
        </div>
    </nav>
    </header>
    </>
    )
} 

export default Navbar 