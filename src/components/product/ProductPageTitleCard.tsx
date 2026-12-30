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
                        প্রতি {convertUnitToBengali(productDetailData)} · {productDetailData.categoryNameBn}
                    </p>
                    <p className="text-base-content/60">
                        গতকালের তুলনায় আজ দাম 
                        { productDetailData.change.dir === 'up' && <b>{' বেড়েছে'}</b>}
                        
                        {productDetailData.change.dir === 'down' && <b>{' কমেছে'}</b>}

                        {productDetailData.change.dir === 'flat' && <b>{' অপরিবর্তিত'}</b>}

                        <span className="ml-1">
                            {covertPctToBengali(productDetailData.change.pct)}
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

                <div className={`flex justify-center items-center ${productDetailData.change.dir === 'up' ? 'text-red-700' : productDetailData.change.dir === 'down' ? 'text-green-700' : 'text-gray-500'}`}>
                    <span>{dynamicRatioSymble(productDetailData.change.dir)}</span> 
                    {covertPctToBengali(productDetailData.change.pct)}
                </div>

            </div>

        </div>
    );
}

export default ProductPageTitleCard