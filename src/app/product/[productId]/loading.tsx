import ProductDetailSkeleton from "@/components/ui/ProductDetailSkeleton";
import TitleBoxSkeleton from "@/components/ui/TitleboxSkeleton";

function Loading() {

    return (
        <div className="flex flex-col gap-10">
            {/* Title Box */}
            <TitleBoxSkeleton />

            {/* Product Detail */}
            <ProductDetailSkeleton />
        </div>
    );
}

export default Loading