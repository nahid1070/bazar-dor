import ProductCardSkeleton from "@/components/ui/ProductCardSkeleton";
import TitleBoxSkeleton from "@/components/ui/TitleboxSkeleton";

function Loading() {

    return (
        <div className="flex flex-col gap-5">
            {/* Title Box */}
            <TitleBoxSkeleton />

            {/* Product Card */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                {
                    Array.from({length: 6}).map(
                        (item, idx) => <ProductCardSkeleton key={idx} />
                    )
                }
            </div>
        </div>
    );
}

export default Loading