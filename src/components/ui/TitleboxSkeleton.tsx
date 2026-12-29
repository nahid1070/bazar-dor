function TitleBoxSkeleton() {

    return (
        // TitleBox Skeleton
        <div className="card bg-[#FAFCFA] border-base-300 p-4 rounded-2xl">
           
          <div className="flex w-52 flex-col gap-4">
                <div className="flex items-center gap-4">
                    <div className="skeleton h-16 w-16 shrink-0 rounded-full bg-[#05893E]/5"></div>
                    <div className="flex flex-col gap-4">
                        <div className="skeleton h-4 w-20 bg-[#05893E]/5"></div>
                        <div className="skeleton h-4 w-60 bg-[#05893E]/5"></div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default TitleBoxSkeleton