import Link from "next/link";

function NotFoundPage() {

    return (
        <div className="flex flex-col justify-center items-center min-h-[60vh] gap-3">
            <span className="text-7xl">🧺</span>
            <h2 className="text-2xl md:text-3xl font-medium">
                পাতাটি খুঁজে পাওয়া যায়নি
            </h2>
            <p className="text-base-content/70 text-center text-base md:text-lg">
                আপনি যে পণ্য বা পাতাটি খুঁজছেন সেটি সরানো হয়েছে বা কখনো ছিল না।
            </p>
            
            <div>
                <Link
                    href={'/'}
                    className="btn btn-primary btn-md tracking-wider rounded-xl">
                    হোম পেজে যান
                </Link>
            </div>

        </div>
    );
}

export default NotFoundPage