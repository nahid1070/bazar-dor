import Image from "next/image";
import Link from "next/link";

function HeroSection() {

    return(
        <>
        <section className="flex bg-base-100/95 border border-base-300 
        rounded-2xl px-5 py-10 flex-col lg:flex-row">

            <div className="w-full lg:w-1/2">
                <div className="bg-[#05893e]/10 px-3 py-1 rounded-full inline-block 
                mb-3 text-[#05893e]">
                    মঙ্গলবার, ২২ ডিসেম্বর, ২০২৬
                </div>

                <h1 className="text-4xl md:text-5xl font-semibold">
                    আজকের বাজারের দাম এক নজরে
                </h1>

                <p className="text-base-content/70 text-lg mt-2">
                    চাল, ডাল, তেল, সবজি, মাছ, মাংস, ডিম ও মসলার দাম — বাজারভিত্তিক বিস্তারিত, গড়, 
                    সর্বনিম্ন-সর্বাধিক এবং দামের পরিবর্তন এক জায়গায়।
                </p>

                <Link
                    href={'#all-product'} 
                    className="btn bg-[#05893e] text-white rounded-lg text-lg 
                    font-normal mt-4"
                >
                    সব পণ্য দেখুন
                </Link>
            </div>

            <div className="w-full lg:w-1/2 flex lg:justify-end p-2">
                <Image 
                    width={380} 
                    height={380} 
                    src={'/bazar-hero.svg'} 
                    alt="Hero Image"
                    className="w-sm"
                />
            </div>

        </section>
        </>
    );
}

export default HeroSection