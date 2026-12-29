import { Nav } from "@/type/nav.type";
import Link from "next/link";

async function Navbar() {

    // fetching Categories for Navigation
    const res = await fetch('https://openapi.programming-hero.com/api/bazardor/categories');
    const navData:Nav[] = await res.json();

    return (
        <nav className="max-w-6xl mx-auto border-t border-base-200">
            <ul className="flex gap-2 overflow-x-auto py-2">
                {
                    navData.map( 
                        navItem => 
                        <li key={navItem.id}>
                            <Link 
                                href={`/category/${navItem.slug}`} 
                                className="btn btn-ghost btn-sm rounded-lg text-sm">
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