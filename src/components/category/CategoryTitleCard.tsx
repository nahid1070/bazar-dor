import { SingleCategory } from "@/type/singleCategory.type";

interface SingleCategoryTitleProps {
    singleCategoryData: SingleCategory;
    categoryLength: number;
}

function CategoryTitleCard({ singleCategoryData, categoryLength } : SingleCategoryTitleProps) {

    // Coverting English Numbers to Bengali
    const toBanglaNumber = (num: string) => {
        const covertNum = parseFloat(num)
        return new Intl.NumberFormat('bn-BD').format(covertNum);
    };

    return (
        <div className="card border p-5 border-base-300 bg-base-100/95 rounded-2xl 
        transition ease-in-out duration-200">
            <div className="flex gap-1 items-center">
                <div className="p-1 rounded-2xl">
                    <span className="text-4xl">{singleCategoryData.icon}</span>
                </div>
                <div>
                    <h3 className="text-3xl font-medium">{singleCategoryData.nameBn}</h3>
                    <p className="text-base-content/60 -mt-1">
                    {toBanglaNumber(
                        categoryLength.toString()
                    )}টি পণ্যের আজকের দাম ও পরিবর্তন</p>
                </div>
            </div>
        </div>
    );
}

export default CategoryTitleCard