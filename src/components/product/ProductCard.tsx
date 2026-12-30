import { Products } from "@/type/products.type";
import Link from "next/link";

interface ProductCardProps {
    product: Products;
}

function ProductCard({ product } : ProductCardProps ) {

    // Coverting English Numbers to Bengali
    const toBanglaNumber = (num: string) => {
        const covertNum = parseFloat(num)
        return new Intl.NumberFormat('bn-BD').format(covertNum);
    };

    // Coverting Unit to Bengali unit
    const convertUnitToBengali = (product : Products) => {

        let productUnit = '';

        switch(product.unit) {
            case 'kg' :
                productUnit += 'কেজি';
            break;

            case 'litre' :
                productUnit += 'লিটার';
            break;

            case 'dozen' :
                productUnit += 'ডজন';
            break;

            case 'piece' :
                productUnit += 'পিস';
            break;
        }

        return productUnit;

    }

    // Making dynamic Ratio Symble
    const dynamicRatioSymble = (symble : string) => {

        let ratioSymble = '';

        if (symble === 'up') {
           ratioSymble = '▲';

        } else if (symble === 'down') {
            ratioSymble = '▼';

        } else{
            ratioSymble = '— ';

        }

        return ratioSymble;
    }


    // Convert Percentage price value to Bengali
    const covertPctToBengali = (pct : number) => {
       // Removing the Minus
        const positivePct = Math.abs(pct);

        // Converting to Bengali
        const covertRatioToBN = new Intl.NumberFormat('bn-BD', {
            style: 'percent',
            minimumFractionDigits: 1,
            maximumFractionDigits: 2
            
        }).format(positivePct / 100)


        return covertRatioToBN;
    }
        

    return (
        <Link
            href={`/product/${product.id}`}
            className="bg-[#FAFCFA] card border p-3 border-base-300 rounded-2xl 
            transition ease-in-out duration-200 hover:border-[#05893e] hover:shadow-sm">
            {/* Image & Unit */}
            <div className="flex gap-2 items-center">
                <div className="bg-[#F0F5F0] p-4 rounded-2xl">
                    <span className="text-2xl">{product.image}</span>
                </div>
                <div>
                    <h3 className="text-xl font-medium">{product.nameBn}</h3>
                    <p className="text-base-content/60">প্রতি {convertUnitToBengali(product)}</p>
                </div>
            </div>
            
            {/* Todays Price */}
            <div className="flex items-center justify-between mt-2">
                {/* Price */}
                <div>
                    <h4 className="text-base-content/60">আজকের দাম</h4>
                    <h2 className="text-xl font-bold">
                        {toBanglaNumber(product.today)} 
                        <span className="text-sm font-medium"> টাকা</span>
                    </h2>
                </div>

                {/* Percentage */}
                <span 
                    className=
                    {`badge bg-[#F0F5F0] ${product.change.dir === 'up' ? 
                        'text-red-700/80' : product.change.dir === 'down' ? 
                        'text-green-700/80' : ''} rounded-2xl `}>
                    {dynamicRatioSymble(product.change.dir)}
                    {covertPctToBengali(product.change.pct)}
                </span>
            </div>
        </Link>
    );
}

export default ProductCard