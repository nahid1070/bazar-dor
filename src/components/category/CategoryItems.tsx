'use client';

import { Products } from "@/type/products.type";
import ProductCard from "../homepage/ProductCard";
import { ChangeEvent, useState } from "react";

interface CategoryItemsProps {
    categoryData: Products[];
}

function CategoryItems({ categoryData } : CategoryItemsProps) {

    // State for Sorting Category Items
    const [sorted, setSorted] = useState('');

    // Selection Handler to Get the Sorting Selection Value
    const selectionHandler = (e: ChangeEvent<HTMLSelectElement>) => {
        
        // Selected Value
        const selectedValue = e.currentTarget.value;
        setSorted(selectedValue);
    }

    // Sorting Logic
    let sortedCategoryData:Products[] = [];
    
    if (sorted === 'low-to-high') {

        sortedCategoryData = categoryData.toSorted(

            (a, b) => Number(a.today) - Number(b.today)
        )

        console.log('Low', sortedCategoryData);

    } else if (sorted === 'high-to-low') {
        sortedCategoryData = categoryData.toSorted(

            (a, b) => Number(b.today) - Number(a.today)
        )

        console.log('High', sortedCategoryData);

    } else {

        sortedCategoryData = categoryData;

    }

    // Coverting English Numbers to Bengali
    const toBanglaNumber = (num: string) => {
        const covertNum = parseFloat(num)
        return new Intl.NumberFormat('bn-BD').format(covertNum);
    };

    return (
        <>
        {/* Sorting */}
        <div className="flex text-base-content/70 justify-between items-center py-3">
            মোট { toBanglaNumber(
                categoryData.length.toString()
            ) }টি পণ্য দেখানো হচ্ছে

            {/* Sorting */}
            <div className="flex items-center gap-2">
                <label htmlFor="sort-products">সাজান</label>
                <select
                    onChange={selectionHandler} 
                    id="sort-products" defaultValue="sort" 
                    className="select select-sm lg:select-md rounded-lg">
                    <option value={'default'}>ডিফল্ট</option>
                    <option value={'low-to-high'}>দাম: কম থেকে বেশি</option>
                    <option value={'high-to-low'}>দাম: বেশি থেকে কম</option>
                </select>
            </div>
        </div>

        {/* Category products */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
            {
                sortedCategoryData.map(
                    product => 
                    <ProductCard 
                        key={product.id} 
                        product={product} 
                    />
                )
            }
        </div>
        </>
    );
}

export default CategoryItems