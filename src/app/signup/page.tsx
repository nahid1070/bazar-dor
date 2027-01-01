'use client';

import { signIn, signUp } from "@/lib/auth-client";
import Link from "next/link";
import { redirect } from "next/navigation";
import { useState } from "react";
import toast from "react-hot-toast";

interface FormType {
    name: string;
    email: string;
    password: string;
    confirmPassword?: string;
}

function SignUpage() {


    // Declaring State to Handle Form Errors
    const [nameError, setNameError] = useState(false);
    const [emailError, setEmailError] = useState(false);
    const [passwordError, setPasswordError] = useState(false);
    const [confirmPasswordError, setconfirmPasswordError] = useState(false);

    // Declaring Loading State to Handle Login delay
    const [loading, setLoading] = useState(false);

    // Declaring Google Loading State to Handle Google Signin
    const [googleLoading, setGoogleLoading] = useState(false);

    // Declaring Github Loading State to Handle Github Signin
    const [githubLoading, setGithubLoading] = useState(false);


    // SignUp Form Handler
    const singUpFormHandler = async (event: React.SubmitEvent<HTMLFormElement> ) => {
        // Disabling Default Refresh
        event.preventDefault();

        // Getting the form data
        const formData = new FormData(event.target);
        const signUpData = Object.fromEntries( formData.entries() ) as unknown as FormType;

        // Distructuring form's user data
        const {name, email, password, confirmPassword} = signUpData;


        // SignUp Form Validation - Error Handling
        // Name Error
        if ( !name || name.length < 2 ) {
            
            setNameError(true);

        } else {

            setNameError(false);

        }

        // Email Error
        if ( !email ) {

            setEmailError(true);

        } else {

            setEmailError(false);
        }

        // Password Error
        if ( !password || password.length < 8) {
            
            setPasswordError(true);

        } else {
           setPasswordError(false);

        }

        // Confirm Password Error
        if ( confirmPassword !== password ) {

            setconfirmPasswordError(true);

        } else {

            setconfirmPasswordError(false);
        }

        // Showing Toast if any fields got errors and return 0
        if (!name || !email || !password || !confirmPassword 
            || password !== confirmPassword) {

            toast.error("ফর্মের তথ্য ঠিক করে আবার চেষ্টা করুন।");

            return 0;
        }


        //Creating SignUp Functionality using BetterAuth
        const {data, error} = await signUp.email(
            {
                name: name,
                email: email,
                password: password,

                callbackURL: '/'
            },

            {
                onRequest: () => {
                    setLoading(true) // Enabling Loading Spinner
                },

                onSuccess: () =>{
                    setLoading(false); // Disabling loading spinner
                },

                onError: () => {
                    setLoading(false); // Disabling loading spinner
                }

            }
        );

        // Triggering a Toast on Success
        if ( data ) {
            toast.success("অ্যাকাউন্ট তৈরি হয়েছে! স্বাগতম।");
            redirect('/');
        }

        // If SignUp got any errors
        if ( error ) {

            // Display toast if email exist
            if ( error.status === 422 ){
                toast.error("এই ইমেইল দিয়ে আগে থেকেই একটি অ্যাকাউন্ট আছে। সাইন ইন করে নিন।");
                return 0;
            }

            // Display toast if get other errors
            toast.error(error.message as string);
        }
        
    }

    // Google SignIn Handler
    const googleSignInHandler = async () => {

        // Enabling the Loader
        setGoogleLoading(true);

        const { data } = await signIn.social({
            provider: 'google',
            
        });

        // Triggering a Toast on Success
        if ( data ) {

            // Disabling the Loader
            setGoogleLoading(false);

            // Displaying toast on success
            toast.success("অ্যাকাউন্ট তৈরি হয়েছে! স্বাগতম।");
            redirect('/');

        }

    }

    // Github SignIn Handler
    const githubSignInHandler = async () => {

        // Enabling the Loader
        setGithubLoading(true);

        const { data } = await signIn.social({
            provider: 'github',
            
        });

        // Triggering a Toast on Success
        if ( data ) {

            // Disabling the Loader
            setGithubLoading(false);

            // Displaying toast on success
            toast.success("অ্যাকাউন্ট তৈরি হয়েছে! স্বাগতম।");
            redirect('/');

        }
    }

    return (
        <div className="flex flex-col justify-center">

            {/* Title */}
            <h2 className="text-3xl font-semibold text-center">
                অ্যাকাউন্ট তৈরি করুন
            </h2>
            <p className="text-base-content/70 text-center">
                বিনা খরচে সাইন আপ করে সব বিস্তারিত দাম দেখুন।
            </p>

            {/* Form Box */}
            <div className="flex justify-center mt-4">
                <form onSubmit={singUpFormHandler}>
                    <fieldset 
                        className="bg-[#FAFCFA] fieldset border-base-300 
                        rounded-xl border text-base flex
                        flex-col gap-4 px-5 py-6 max-w-md"
                    >

                        {/* Name */}
                        <div>
                            <label className="label text-base-content/90">
                                নাম
                            </label>

                            <input 
                                type="text"
                                name="name" 
                                className={`input w-full rounded-lg`} 
                                placeholder="যেমন: রহিম উদ্দিন"
                            />
                            {/* Error Handling */}
                            {
                               (nameError) &&
                                <span className={`text-sm text-error`}>
                                    নাম কমপক্ষে ২ অক্ষরের হতে হবে।
                                </span>
                            }
                        </div>
                        
                        {/* Email */}
                        <div>
                            <label className="label text-base-content/90">
                                ইমেইল
                            </label>

                            <input 
                                type="email"
                                name="email" 
                                className={`input w-full rounded-lg `} 
                                placeholder="you@example.com" 
                            />
                            {/* Error Handling */}
                            {
                               (emailError) &&
                                <span className={`text-sm text-error`}>
                                    সঠিক ইমেইল ঠিকানা দিন।
                                </span>
                            }
                        </div>
                        
                        {/* Password */}
                        <div>
                            <label className="label text-base-content/90">
                            পাসওয়ার্ড
                            </label>

                            <input 
                                type="password"
                                name="password" 
                                className={`input w-full rounded-lg`}
                                placeholder="কমপক্ষে ৮ অক্ষর" 
                                
                            />
                            {/* Error Handling */}
                            {
                               (passwordError) &&
                                <span className={`text-sm text-error`}>
                                    পাসওয়ার্ড কমপক্ষে ৮ অক্ষরের হতে হবে।
                                </span>
                            }
                        </div>
                        
                        {/* Confrim Password */}
                        <div>
                            <label className="label text-base-content/90">
                                পাসওয়ার্ড নিশ্চিত করুন
                            </label>
                            <input 
                                type="password" 
                                name="confirmPassword" 
                                className="input w-full rounded-lg" 
                                placeholder="আবার লিখুন"
                                 
                            />
                             {/* Error Handling */}
                            {
                               (confirmPasswordError) &&
                                <span className={`text-sm text-error`}>
                                    দুটি পাসওয়ার্ড মিলছে না।
                                </span>
                            }
                        </div>
                        
                        {/* SignUp Button */}
                        <button
                            disabled={loading || googleLoading || githubLoading } 
                            className="btn btn-primary text-white rounded-lg 
                            shadow-sm">
                            
                            {/* Loading Spinner */}
                            { loading && <span className="loading loading-spinner loading-sm"></span> }

                            অ্যাকাউন্ট তৈরি করুন

                        </button>

                        <div className="divider text-base-content/90 text-sm m-1">অথবা</div>
                        
                        {/* Social Buttons */}
                        <div className="flex flex-col md:flex-row gap-3">
                            {/* Google */}
                            <button
                                type="button"
                                onClick={googleSignInHandler}
                                disabled={loading || googleLoading || githubLoading } 
                                className="btn btn-outline rounded-lg">

                                {
                                    !googleLoading && 
                                    <svg aria-label="Google logo" width="16" height="16" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><g><path d="m0 0H512V512H0" fill="#fff"></path><path fill="#34a853" d="M153 292c30 82 118 95 171 60h62v48A192 192 0 0190 341"></path><path fill="#4285f4" d="m386 400a140 175 0 0053-179H260v74h102q-7 37-38 57"></path><path fill="#fbbc02" d="m90 341a208 200 0 010-171l63 49q-12 37 0 73"></path><path fill="#ea4335" d="m153 219c22-69 116-109 179-50l55-54c-78-75-230-72-297 55"></path></g></svg>
                                }

                                {/* Loading Spinner */}
                                { googleLoading && 
                                <span className="loading loading-spinner loading-sm"></span> }

                                Google দিয়ে চালিয়ে যান

                            </button>

                            {/* GitHub */}
                            <button
                                type="button"
                                onClick={githubSignInHandler}
                                disabled={loading || googleLoading || githubLoading } 
                                className="btn btn-outline rounded-lg">

                                {
                                    !githubLoading &&
                                    <svg aria-label="GitHub logo" width="16" height="16" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path fill="black" d="M12,2A10,10 0 0,0 2,12C2,16.42 4.87,20.17 8.84,21.5C9.34,21.58 9.5,21.27 9.5,21C9.5,20.77 9.5,20.14 9.5,19.31C6.73,19.91 6.14,17.97 6.14,17.97C5.68,16.81 5.03,16.5 5.03,16.5C4.12,15.88 5.1,15.9 5.1,15.9C6.1,15.97 6.63,16.93 6.63,16.93C7.5,18.45 8.97,18 9.54,17.76C9.63,17.11 9.89,16.67 10.17,16.42C7.95,16.17 5.62,15.31 5.62,11.5C5.62,10.39 6,9.5 6.65,8.79C6.55,8.54 6.2,7.5 6.75,6.15C6.75,6.15 7.59,5.88 9.5,7.17C10.29,6.95 11.15,6.84 12,6.84C12.85,6.84 13.71,6.95 14.5,7.17C16.41,5.88 17.25,6.15 17.25,6.15C17.8,7.5 17.45,8.54 17.35,8.79C18,9.5 18.38,10.39 18.38,11.5C18.38,15.32 16.04,16.16 13.81,16.41C14.17,16.72 14.5,17.33 14.5,18.26C14.5,19.6 14.5,20.68 14.5,21C14.5,21.27 14.66,21.59 15.17,21.5C19.14,20.16 22,16.42 22,12A10,10 0 0,0 12,2Z"></path></svg>
                                }

                                {/* Loading Spinner */}
                                { githubLoading && 
                                    <span 
                                        className="loading loading-spinner loading-sm">
                                    </span> }
                                    
                                GitHub দিয়ে চালিয়ে যান

                            </button>
                        </div>

                        <div className="text-center text-base-content/70">
                            অ্যাকাউন্ট আছে?  
                            <Link 
                                href={'/signin'}
                                className="text-green-700 underline ml-1"
                            >
                                সাইন ইন করুন
                            </Link>
                        </div>
                    </fieldset>
                    
                    {/* Bottom Link */}
                    <div className="text-center text-base-content/70 underline p-5">
                        <Link href={'/'}>← হোম পেজে ফিরে যান</Link>
                    </div>
                </form>
            </div>
        </div>
    );
}

export default SignUpage