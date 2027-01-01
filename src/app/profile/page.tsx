'use client';

import { signOut, updateUser, useSession } from "@/lib/auth-client";
import { CircleUserRound } from "lucide-react";
import { redirect } from "next/navigation";
import { useState } from "react";
import toast from "react-hot-toast";

function ProfilePage () {

    // Session Handling
    const { data:session } = useSession();

    // Declaring State to handle form errors
    const [hasError, setHasError] = useState(false);

    // Handle Update UserInfo
    const handleUpdateUser = async (event: React.SubmitEvent<HTMLFormElement>) => {
        // Disabling form's defaul behaviour
        event.preventDefault();

        // Getting the form data
        const formData = new FormData(event.target);
        const updateUserData = Object.fromEntries(formData.entries()) as {name: string};

        // Form Validation
        if (!updateUserData.name || updateUserData.name.length < 2) {

            setHasError(true);
            return 0;

        } else {
            setHasError(false);
            
        }

        // Update using BetterAuth
        const { data:updated } = await updateUser({
            name: updateUserData.name as string
        });

        // Displaying a Toast If user updated Successfully
        if ( updated ){
            toast.success("নাম সফলভাবে হালনাগাদ হয়েছে।");
        }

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
        <div className="max-w-3xl mx-auto w-full flex flex-col gap-y-4">
            {/* Title Box */}
            <div>
                <h2 className="text-3xl font-medium">
                    আমার প্রোফাইল
                </h2>
                <p className="text-base-content/70">
                    আপনার অ্যাকাউন্টের তথ্য এখানে দেখুন।
                </p>
            </div>
            
            {/* User Info Box */}
            <div className="flex flex-col md:flex-row justify-between items-center bg-white border 
            border-base-300 rounded-2xl p-5">
                <div className="flex flex-col md:flex-row items-center gap-2">

                    {
                        session?.user.image &&
                        <div className="w-20 h-20">
                            <img 
                                src={session?.user.image} 
                                alt="Profile Image" 
                                className="object-cover w-full h-full"
                            />
                        </div>
                    }

                    {
                        !session?.user.image &&
                        <div>
                            <CircleUserRound 
                            size={60} 
                            color="#c4f000" 
                            strokeWidth={1.75} 
                            />
                        </div>
                    }

                    <div className="flex flex-col justify-start items-center text-center md:text-left mb-2">
                        <h4 className="font-medium text-xl text-left">
                            {session?.user.name}
                        </h4>
                        <p className="text-gray-500 ">
                            {session?.user.email}
                        </p>
                    </div>
                </div>

                {/* SignOut Button */}
                <button
                    onClick={signOutHandler} 
                    className="btn btn-outline btn-error rounded-lg hover:text-white">
                    ↩︎ সাইন আউট
                </button>
            </div>

            {/* Profile Update Form */}
            <div className="card bg-white border border-base-300 rounded-2xl p-5">
                <h3 className="text-xl font-medium">
                    নাম হালনাগাদ করুন
                </h3>

                <form onSubmit={handleUpdateUser} className="w-full">
                    <fieldset className="fieldset rounded-box w-full p-1 md:p-4">
                        <label className="label text-xl">নাম</label>
                        <input 
                            type="text" 
                            className={`${hasError && 'border border-red-600'} input w-full rounded-lg`}
                            name="name"
                            placeholder="নাম"
                        />
                        {
                            hasError && 
                            <span className="text-sm text-red-600">নাম কমপক্ষে ২ অক্ষরের হতে হবে।</span>
                        }

                        <button className="btn btn-neutral rounded-lg 
                        bg-[#05893e] border-0 text-white mt-4">
                            নাম হালনাগাদ করুন
                        </button>
                    </fieldset>
                </form>
            </div>
        </div>
    );
}

export default ProfilePage