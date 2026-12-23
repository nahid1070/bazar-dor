import CategoryTitleCard from "@/components/category/CategoryTitleCard";
import { Products } from "@/type/products.type";
import { SingleCategory } from "@/type/singleCategory.type";

async function CategoryDetailPage({ params } : { params: { categorySlug: string} }) {

    // Getting the slug
    const { categorySlug } = await params;

    // Getting the Signle Category Info
    const res = await fetch(`https://openapi.programming-hero.com/api/bazardor/categories/${categorySlug}`);
    const singleCategoryData:SingleCategory = await res.json();

    return (
        <>
        <CategoryTitleCard singleCategoryData={singleCategoryData} />

        
        </>
    );
}

export default CategoryDetailPage