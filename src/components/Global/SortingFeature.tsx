'use client';

import { ChangeEvent, Dispatch, SetStateAction } from "react";

interface SortingFeatureProps {
    setSorted: Dispatch<SetStateAction<string>>;
    productDataLength: number | string;
}

function SortingFeature({ setSorted, productDataLength } : SortingFeatureProps) {

    // Coverting English Numbers to Bengali
    const toBanglaNumber = (num: string) => {
        const covertNum = parseFloat(num)
        return new Intl.NumberFormat('bn-BD').format(covertNum);
    };


   // Selection Handler to Get the Sorting Selection Value
    const selectionHandler = (e: ChangeEvent<HTMLSelectElement>) => {
           
        // Sorting the Selected Value 
         const selectedValue = e.currentTarget.value;

        // storing it to Set State function    
        setSorted(selectedValue);
    }

    return (
        <div className="flex text-base-content/70 justify-between items-center py-3">
            মোট { toBanglaNumber(
                productDataLength.toString()
            ) }টি পণ্য দেখানো হচ্ছে

            {/* Sorting */}
            <div className="flex items-center gap-2">
                <label htmlFor="sort-products">সাজান</label>
                <select
                    onChange={selectionHandler} 
                    id="sort-products" defaultValue="sort" 
                    className="select select-md rounded-lg">
                    <option value={'default'}>ডিফল্ট</option>
                    <option value={'low-to-high'}>দাম: কম থেকে বেশি</option>
                    <option value={'high-to-low'}>দাম: বেশি থেকে কম</option>
                </select>
            </div>
        </div>
    );
}

export default SortingFeature;