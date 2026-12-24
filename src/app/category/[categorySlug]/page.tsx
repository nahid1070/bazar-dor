import CategoryTitleCard from "@/components/category/CategoryTitleCard";
import ProductCard from "@/components/homepage/ProductCard";
import { Products } from "@/type/products.type";
import { SingleCategory } from "@/type/singleCategory.type";

async function CategoryDetailPage({ params } : { params: { categorySlug: string} }) {

    // Getting the slug
    const { categorySlug } = await params;

    // Getting the Category Title Info
    const res = await fetch(`https://openapi.programming-hero.com/api/bazardor/categories/${categorySlug}`);
    const singleCategoryData:SingleCategory = await res.json();

    // Getting Category info
    const categoryRes = await fetch(`https://openapi.programming-hero.com/api/bazardor/products?category=${categorySlug}`);

    const categoryData:Products[] = await categoryRes.json();

    return (
        <>
        <CategoryTitleCard singleCategoryData={singleCategoryData} />

        <div>
            <div className="flex text-base-content/70 justify-between items-center py-3">
                মোট ৫টি পণ্য দেখানো হচ্ছে

                {/* Sorting */}
                <div className="flex items-center gap-2">
                    <label htmlFor="sort-products">সাজান</label>
                    <select id="sort-products" defaultValue="sort" className="select select-md rounded-lg">
                        <option value={'default'}>ডিফল্ট</option>
                        <option value={'low-to-high'}>দাম: কম থেকে বেশি</option>
                        <option value={'high-to-low'}>দাম: বেশি থেকে কম</option>
                    </select>
                </div>
            </div>

            <div className="grid grid-cols-3 gap-5">
                {
                    categoryData.map(
                        product => 
                        <ProductCard 
                            key={product.id} 
                            product={product} 
                        />
                    )
                }
            </div>
        </div>
        </>
    );
}

export default CategoryDetailPage