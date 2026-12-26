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
    let productUnit = 'প্রতি ';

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

    // Pricing Up and Down Symbol
    const productPrice = Math.abs(product.change.pct);
    let priceSymble = '';

    let priceRatio = '';

    if (product.change.dir === 'up') {
        priceSymble = ' ▲ ';
    } else if (product.change.dir === 'down') {
        priceSymble = ' ▼ ';
    } else{
        priceSymble = ' — 0.'; 
    }

    priceRatio = priceSymble + productPrice + '%';
        

    return (
        <Link
            href={`/product/${product.id}`}
            className="card border p-3 border-base-300 bg-base-100/95 rounded-2xl 
        transition ease-in-out duration-200 hover:border-[#05893e] hover:shadow-sm"
        >
            <div className="flex gap-2 items-center">
                <div className="bg-[#F0F5F0] p-4 rounded-2xl">
                    <span className="text-2xl">{product.image}</span>
                </div>
                <div>
                    <h3 className="text-xl font-medium">{product.nameBn}</h3>
                    <p className="text-base-content/60">{productUnit}</p>
                </div>
            </div>

            <div className="flex items-center justify-between mt-2">
                <div>
                    <h4 className="text-base-content/60">আজকের দাম</h4>
                    <h2 className="text-xl font-bold">
                        {toBanglaNumber(product.today)} 
                        <span className="text-sm font-medium"> টাকা</span>
                    </h2>
                </div>

                <span 
                    className=
                    {`badge bg-[#F0F5F0] ${product.change.dir === 'up' ? 
                        'text-red-700/80' : product.change.dir === 'down' ? 
                        'text-green-700/80' : ''} rounded-2xl `}>
                    {priceRatio}
                </span>
            </div>
        </Link>
    );
}

export default ProductCard