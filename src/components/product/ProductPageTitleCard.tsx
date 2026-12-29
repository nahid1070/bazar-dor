import { Products } from "@/type/products.type";

interface ProductDetailCardProps {
    productDetailData: Products;
}

async function ProductPageTitleCard({ productDetailData } : ProductDetailCardProps) {

    // Coverting English Numbers to Bengali
    const toBanglaNumber = (num: string) => {
        const covertNum = parseFloat(num)
        return new Intl.NumberFormat('bn-BD').format(covertNum);
    };

    // Coverting Unit to Bengali unit
    let productUnit = 'প্রতি ';

    switch(productDetailData.unit) {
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
    const priceDirection = productDetailData.change.dir;
    let priceRatioSymble = '';
    let priceRatio = '';

    if (priceDirection === 'up') {
        priceRatioSymble = '▲';
    } else if (priceDirection === 'down') {
        priceRatioSymble = '▼';
    } else{
        priceRatioSymble = '— 0'; 
    }

    priceRatio = priceRatioSymble + Math.abs(productDetailData.change.pct) + '%';



    return (
        <div className="border px-5 py-4 border-base-300 bg-base-100/95 rounded-2xl 
        transition ease-in-out duration-200 flex flex-col md:flex-row justify-between
        gap-4">

            <div className="flex flex-col md:flex-row items-start md:items-center gap-3 ">
                <div className="bg-[#F0F5F0] p-5 rounded-2xl">
                    <span className="text-4xl">
                        {productDetailData.image}
                    </span>
                </div>
                <div>
                    <h3 className="text-4xl font-medium">
                        {productDetailData.nameBn}
                    </h3>
                    <p className="text-base-content/60 -mt-1">
                        {productUnit} · {productDetailData.categoryNameBn}
                    </p>
                    <p className="text-base-content/60">
                        গতকালের তুলনায় আজ দাম { priceDirection === 'up' ? 
                        <b>{'বেড়েছে'}</b> : <b>{'কমেছে'}</b>}

                        <span className="ml-1">
                            { toBanglaNumber( 
                                Math.abs(productDetailData.change.pct).toString() 
                            )}%
                        </span>
                    </p>
                </div>
            </div>

            <div className="bg-[#F0F5F0] rounded-2xl text-center p-5">

                <p className="text-base-content/60">আজকের দাম</p>

                <h2 className="text-4xl font-medium">
                    {toBanglaNumber(productDetailData.today)}
                </h2>
                <p className="text-base-content/60">টাকা / কেজি</p>

                <p className={`${priceDirection === 'up' && 'text-red-700'} text-green-700`}>
                    {priceRatio}
                </p>

            </div>

        </div>
    );
}

export default ProductPageTitleCard