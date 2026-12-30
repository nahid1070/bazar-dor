'use client';

import { Nav } from "@/type/nav.type";
import Link from "next/link";
import { usePathname } from "next/navigation";

interface NavbarProps {
    navData: Nav[];
}

function Navbar({ navData }: NavbarProps) {

    // Getting the URL Path
    const pathname = usePathname();
    console.log(pathname);
    

    return (
        <nav className="max-w-6xl mx-auto border-t border-base-200">
            <ul className="flex gap-2 overflow-x-auto py-2">
                {
                    navData.map( 
                        navItem => 
                        <li key={navItem.id}>
                            <Link 
                                href={`/category/${navItem.slug}`} 
                                className={`btn btn-sm rounded-lg text-sm ${pathname.includes(navItem.slug) ? 'btn-primary' : 'btn-ghost'}`}>
                                {navItem.icon} {navItem.nameBn}
                            </Link>
                        </li> 
                    )
                }
            </ul>
        </nav>
    );
}

export default Navbar