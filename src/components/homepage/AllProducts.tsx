'use client'

import { Products } from "@/type/products.type";
import ProductCard from "../product/ProductCard";
import SortingFeature from "../Global/SortingFeature";
import { useState } from "react";

interface AllProductsProps {
    productData: Products[];
}

function AllProducts({ productData } : AllProductsProps) {
  
    // State for Sorting Category Items
    const [sorted, setSorted] = useState('');

    // Sorting Logic to Sort  the Products
    const sortedCategoryData:Products[] = [];
    
    if (sorted === 'low-to-high') {

        const sortedData = productData.toSorted(
            (a, b) => Number(a.today) - Number(b.today)
        );

        sortedCategoryData.push(...sortedData);

    } else if (sorted === 'high-to-low') {
        const sortedData = productData.toSorted(
            (a, b) => Number(b.today) - Number(a.today)
        )

        sortedCategoryData.push(...sortedData);

    } else {

        sortedCategoryData.push(...productData);

    }

    // Product Data Length
    const productDataLength = productData.length


    return (
        <div>
            <SortingFeature 
                productDataLength={productDataLength}
                setSorted={setSorted} 
            />

            {/* Displaying Products */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                {
                    sortedCategoryData.map(
                        product => <ProductCard 
                            key={product.id} 
                            product={product} 
                        />
                    )
                }
            </div>
        </div>
    );
}

export default AllProducts