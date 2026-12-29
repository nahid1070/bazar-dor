function ProductCardSkeleton() {

    return (
        // Product Card Skeleton
        <div className="card bg-[#FAFCFA] border-base-300 p-4 rounded-2xl">
            <div className="flex gap-2 items-center">
                <div className="skeleton h-15 w-15 rounded-2xl bg-[#05893E]/7"></div>
                <div>
                    <div className="skeleton h-5 w-20 bg-[#05893E]/7 rounded-2xl mb-2"></div>
                    <div className="skeleton h-5 w-20 bg-[#05893E]/7 rounded-2xl"></div>
                </div>
            </div>

            <div className="flex items-center justify-between mt-2">
                <div>
                    <div className="skeleton h-5 w-28 rounded-2xl bg-[#05893E]/7 mb-2"></div>
                    <div className="skeleton h-5 w-28 rounded-2xl bg-[#05893E]/7"></div>
                </div>

                <span className="skeleton h-5 w-15 rounded-2xl bg-[#05893E]/7"></span>
            </div>
        </div>
    );
}

export default ProductCardSkeleton;