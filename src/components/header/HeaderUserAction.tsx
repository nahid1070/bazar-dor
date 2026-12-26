import Link from "next/link";

function HeaderUserAction() {

    return (
        <>
        <Link
            href={'/signin'} 
            className="btn btn-ghost text-base"
        >
            সাইন ইন
        </Link>

        <Link
        href={'/signup'} 
            className="btn bg-[#05893e] text-white btn-md 
            rounded-lg text-base"
        >
            সাইন আপ
        </Link>
        </>
    );
}

export default HeaderUserAction