import { Products } from "@/type/products.type";
import ProductCard from "../product/ProductCard";

interface TopRaisesProductsProps {
    productData: Products[];
}

function TopDownProducts({ productData } : TopRaisesProductsProps ) {

    // Getting the Top Products
    const allSortedProducts = productData.toSorted( 
        (a, b) => a.change.pct - b.change.pct 
    );

    // Getting the Top Six products
    const topSixProducts = allSortedProducts.slice(0, 6);
    

    return (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {
                topSixProducts.map(
                    product => 
                    <ProductCard 
                        key={product.id} 
                        product={product}
                    />
                )
            }
        </div>
    );
}

export default TopDownProducts