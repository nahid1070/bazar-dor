import BreadCrubms from "@/components/product/BreadCrubms";
import ProductMarketSummary from "@/components/product/ProductMarketSummary";
import ProductPageTitleCard from "@/components/product/ProductPageTitleCard";
import { Products } from "@/type/products.type";
import Link from "next/link";
import { notFound } from "next/navigation";

interface ProductDetailPageProps {
    params: {
        productId: string;
    }
}

async function ProductDetailPage({ params } : ProductDetailPageProps) {

    // Get the Product Id
    const { productId } = await params;

    // Getting Product Detail Data
    const productRes = 
    await fetch(`https://openapi.programming-hero.com/api/bazardor/products/${productId}`);

    const productDetailData:Products = await productRes.json();

    // Handling the wrong path or product error
    const { error }  = productDetailData;

    if ( error ) { 
        notFound(); // Redirecting to the Not Found Page
    }

    // Product Category Slug
    const productCategorySlug = productDetailData.category;

    // Product Category Bengali Name
    const productCategoryName = productDetailData.categoryNameBn;

    // Current/Active Product Name in BN
    const activeProduct = productDetailData.nameBn;

    // Product Market Data
    const productMarket = productDetailData.markets;


    return (
        <div className="flex flex-col gap-5">
            {/* BreadCrubms */}
            <BreadCrubms 
                productCategoryName={productCategoryName}
                activeProduct={activeProduct}
                productCategorySlug={productCategorySlug}
            />

            {/* Product Detail Title */}
            <ProductPageTitleCard productDetailData={productDetailData} />

            {/* Product Market Summary and Prices */}
            <ProductMarketSummary productMarket={productMarket} />

            {/* Category Link */}
            <div>
                <Link 
                    href={`/category/${productDetailData.category}`} 
                    className="btn btn-ghost rounded-lg">
                        {`${productDetailData.categoryIcon} সব 
                        ${productDetailData.categoryNameBn}`}
                </Link>
            </div>
        </div>
    );
}

export default ProductDetailPage