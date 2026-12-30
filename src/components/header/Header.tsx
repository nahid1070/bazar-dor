import Link from "next/link";
import HeaderUserAction from "./HeaderUserAction";
import Logo from "./Logo";
import Navbar from "./Navbar";

function Header() {

    return(
        <>
        <header className="bg-base-100/95 py-1 md:py-3 border-b border-base-300 backdrop-blur z-10">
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
            <div>
                <Navbar />
            </div>
        </header>
        </>
    );
}

export default Header