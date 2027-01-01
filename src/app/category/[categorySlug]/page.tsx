import CategoryItems from "@/components/category/CategoryItems";
import CategoryTitleCard from "@/components/category/CategoryTitleCard";
import { Products } from "@/type/products.type";
import { SingleCategory } from "@/type/singleCategory.type";
import { notFound } from "next/navigation";

async function CategoryDetailPage({ params } : { params: { categorySlug: string} }) {

    // Getting the slug
    const { categorySlug } = await params;

    // Getting the Category Title Info
    const res = await fetch(`https://openapi.programming-hero.com/api/bazardor/categories/${categorySlug}`);
    const singleCategoryData:SingleCategory = await res.json();

    // Getting Category info
    const categoryRes = await fetch(`https://openapi.programming-hero.com/api/bazardor/products?category=${categorySlug}`);

    const categoryData:Products[] = await categoryRes.json();

    // Handling Category wrong path or data error
    if (singleCategoryData.error || categoryData.length <= 0) {
        notFound() // Redirecting to Not Found Page
    } 

    // Category Length
    const categoryLength = categoryData.length;

    return (
        <>
        <CategoryTitleCard
            categoryLength = {categoryLength} 
            singleCategoryData={singleCategoryData} 
        />

        <div>
            <CategoryItems 
                categoryData={categoryData} 
            />
        </div>
        </>
    );
}

export default CategoryDetailPage