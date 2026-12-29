import ProductCardSkeleton from "@/components/ui/ProductCardSkeleton";
import TitleTextSkeleton from "@/components/ui/TitleTextSkeleton";

function Loading() {

    return (
        <div className="flex flex-col gap-5">
            {/* Hero */}
            <div className="skeleton w-full h-60 bg-[#05893E]/7 rounded-2xl"></div>

            {/* Raising Products */}
            <div className="flex flex-col justify-start gap-5">

                {/* Title */}
                <TitleTextSkeleton />

                {/* Product Card */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                    {
                        Array.from({length: 6}).map(
                            (item, idx) => <ProductCardSkeleton key={idx} />
                        )
                    }
                </div>

            </div>
        </div>
    );
}

export default Loading