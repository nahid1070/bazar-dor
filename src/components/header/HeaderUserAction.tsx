'use client';

import { signOut, useSession } from "@/lib/auth-client";
import { ChevronDown, CircleUserRound } from "lucide-react";
import Link from "next/link";
import { redirect } from "next/navigation";
import { useState } from "react";
import toast from "react-hot-toast";

function HeaderUserAction() {

    // Getting the Session Data
    const { data:session } = useSession();

    // Declaring State to Handle the User Profile Detail Card
    const [open, setOpen] = useState(false);

    // Triggering the User Profile Detail Card
    const handleProfileDetailCard = () => {
        setOpen(!open);
    }

    // Handle Signout Functionality
    const signOutHandler = async () => {
        const { data:logout } = await signOut();
        toast.success('সফলভাবে সাইন আউট হয়েছে।');

        // If successfully Logout
        if (logout) {
            redirect('/');
        }
    }

    return (
        <>

        {

            // If user LoggedIn
            session?.user ? 
            <div className="relative">

                <div
                    onClick={handleProfileDetailCard}
                    className="btn btn-ghost rounded-lg flex justify-end 
                    items-center">

                    {
                        session?.user.image &&
                        <div className="w-15 h-15">
                            <img 
                                src={session?.user?.image} 
                                alt="Profile Image" 
                                className="object-cover w-full h-full"
                            />
                        </div>
                    }

                    {
                        !session.user.image &&
                        <span>
                            <CircleUserRound size={35} color="#05893e" strokeWidth={1.25} />
                        </span>
                    }

                    {session.user.name} 
                    <span>
                        <ChevronDown size={20} color="#999999" strokeWidth={3} />
                    </span>
                </div>

                {/* User Profile Card */}
                <div className="flex flex-col items-start justify-start">
                    <div className={`card border p-4 w-60 border-base-300 justify-start bg-base-100 shadow-lg rounded-2xl absolute top-13 right-0 z-10 flex flex-col ${open ? 'block' : 'hidden'}`}>

                        <h4 className="text-sm text-gray-300 text-left">
                            {session.user.name}
                        </h4>
                        <p className="text-xs text-gray-300 text-left mb-2">
                            {session.user.email}
                        </p>

                        {/* My Profile & Signout Buttons */}
                        <Link
                            href={'/profile'}
                            className="btn btn-ghost font-normal justify-start btn-sm text-base rounded-xl">
                            আমার প্রোফাইল
                        </Link>
                        
                        <button
                            onClick={signOutHandler} 
                            className="btn btn-ghost font-normal text-red-700 justify-start btn-sm text-base rounded-xl">
                            ↩︎ সাইন আউট
                        </button>

                    </div>
                </div>

            </div>  :

            <>
            {/* If user not Logged In */}
            <div className="flex gap-1">
               <Link
                    href={'/signin'}
                    className="btn btn-ghost text-base font-normal md:font-medium btn-sm md:btn-md">
                        সাইন ইন
                </Link>

                <Link
                    href={'/signup'}
                    className="btn bg-[#05893e] text-white md:font-medium btn-sm md:btn-md rounded-lg text-base font-normal">
                        সাইন আপ
                </Link>
            </div>

            </>
        }
        

        </>
    );
}

export default HeaderUserAction