import Link from "next/link";
import HeaderUserAction from "./HeaderUserAction";
import Logo from "./Logo";
import Navbar from "./Navbar";
import { Nav } from "@/type/nav.type";

async function Header() {

    // fetching Categories for Navigation
    const res = await fetch('https://openapi.programming-hero.com/api/bazardor/categories');
    const navData:Nav[] = await res.json();

    return(
        <>
        <header className="bg-[#FAFCFA] py-1 md:py-3 border-b border-base-300 backdrop-blur z-10
        sticky top-0">
            {/* Logo and Action Button Bar */}
            <div className="max-w-6xl mx-auto flex justify-between items-center px-3 py-3">
                <Link href={'/'} className="flex gap-2 items-center">
                    {/* Logo */}
                    <Logo />
                </Link>
                
                <div className="flex gap-2">
                    {/* SignIn/SignOut Button */}
                    <HeaderUserAction />
                </div>
            </div>

            {/* Menu Bar */}
            <div className="border-t border-base-300">
                <Navbar navData={navData} />
            </div>
        </header>
        </>
    );
}

export default Header