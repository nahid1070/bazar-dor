import { Products } from "@/type/products.type";
import MarqueeText from "react-marquee-text";

async function MarqueeContent() {

    // Getting the Products Info for Marquee
    const res = await fetch('https://openapi.programming-hero.com/api/bazardor/products');
    const productData:Products[] = await res.json();

    // Filter Product to excluding flat ratio
    const markqueeData = productData.filter(
        product => product.change.dir !== 'flat'
    ); 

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
            ratioSymble = '— 0.';
        }

        return ratioSymble;
    }

    // Converting Ration to Bengali
    const covertRatioToBengali = (ratio: number) => {
        // Removing the Minus
        const onlyRatio = Math.abs(ratio);

        // Converting to Bengali
        const rationInBangla = toBanglaNumber(onlyRatio.toString());

        return rationInBangla;
    }


    return (
        <div className="flex flex-col -mt-10">

            <ul className="flex flex-wrap items-center gap-2 bg-[#FAFCFA] border-b border-base-300 list-none text-sm">
                <MarqueeText direction="right" duration={10}>
                {
                    markqueeData.map( 
                        markque => 
                        <li key={markque.id} className="border-r border-base-300 py-2 px-2">
                            {/* Icon */}
                            <span>{markque.image} </span>
                            {/* Title/Name */}
                            <span>{markque.nameBn} </span>
                            {/* Unit Value */}
                            <span>{markque.today} </span><span>টাকা/{convertUnitToBengali(markque)} </span>
                            {/* Icon and Ratio */}
                            <span className={markque.change.dir === 'up' ? 'text-red-700' : 'text-green-700'}>{dynamicRatioSymble(markque.change.dir)}</span>
                            <span>{covertRatioToBengali(markque.change.pct)}%</span>
                        </li> 
                    )
                }
                </MarqueeText>
            </ul>

        </div>
    );
}

export default MarqueeContent