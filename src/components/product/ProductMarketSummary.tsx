import { Markets } from "@/type/markets.type";
import ProductMarketTable from "./ProductMarketTable";

interface SummaryItemCardProps {
    productMarket: Markets[];
}

function ProductMarketSummary( { productMarket } : SummaryItemCardProps ) {

    // Coverting English Numbers to Bengali
    const toBanglaNumber = (num: string) => {
        const covertNum = parseFloat(num)
        return new Intl.NumberFormat('bn-BD').format(covertNum);
    };

    // Getting Min and Max Market Price
    const allMaxPrice = productMarket.map( product => product.max);
    const allMinPrice = productMarket.map( prodcut => prodcut.min );

    // All Product Market Prices
    const allMarketPrices = [...allMaxPrice, ...allMinPrice ];

    // Maximum Market Price
    const maxMarketPrice = Math.max(...allMaxPrice);

    // Minimum Market Price
    const minMarketPrice = Math.min(...allMinPrice);
    
    // Getting Average Market Price
    const avgMarketPrice = Math.round(
            allMarketPrices.reduce( 
                (acc, value) => acc + value,
            0) / allMarketPrices.length
    );


    return (
        <div className="bg-base-100 border border-base-300 p-4 rounded-2xl">
            <h2 className="text-xl font-medium mb-3">দামের সারসংক্ষেপ</h2>

            {/* Summary Items */}
            <div className="grid md:grid-cols-3 gap-4">

                {/* Minimum Price Card Item */}
                <div className="bg-base-100 border border-base-300 p-5 rounded-2xl">
                    <p className="text-gray-500 text-sm">সর্বনিম্ন দাম</p>
                    <h4 className="font-medium text-green-700 text-3xl">
                        { toBanglaNumber( minMarketPrice.toString() ) } 
                        <span className="text-sm ml-1">টাকা</span>
                    </h4>
                    <p className="text-gray-500 text-sm">সবচেয়ে কম দামের বাজার</p>
                </div>

                {/* Maximum Price Card Item */}
                <div className="bg-base-100 border border-base-300 p-5 rounded-2xl">
                    <p className="text-gray-500 text-sm">সর্বাধিক দাম</p>
                    <h4 className="font-medium text-red-700 text-3xl">
                        { toBanglaNumber( maxMarketPrice.toString() ) } 
                        <span className="text-sm ml-1">টাকা</span>
                    </h4>
                    <p className="text-gray-500 text-sm">সবচেয়ে বেশি দামের বাজার</p>
                </div>

                {/* Average Price Card Item */}
                <div className="bg-base-100 border border-base-300 p-5 rounded-2xl">
                <p className="text-gray-500 text-sm">গড় দাম</p>
                    <h4 className="font-medium text-green-700 text-3xl">
                        { toBanglaNumber( avgMarketPrice.toString() ) } 
                        <span className="text-sm ml-1">টাকা</span>
                    </h4>
                <p className="text-gray-500 text-sm">প্রতি কেজি-এর হিসাবে</p>
                </div>

            </div>

            <h2 className="text-xl font-medium mb-3 mt-5">বাজারভিত্তিক আজকের দাম</h2>
            <ProductMarketTable productMarket={productMarket} />
        </div>
    );
} 

export default ProductMarketSummary