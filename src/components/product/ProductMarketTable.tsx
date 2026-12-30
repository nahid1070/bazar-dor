import { Markets } from "@/type/markets.type";

interface ProductMarketTableProps{
    productMarket: Markets[];
}

function ProductMarketTable( { productMarket } : ProductMarketTableProps ) {

    // Sorting the Market Price - Low to High
    const sortedMarketPrices = productMarket.toSorted(
        (a, b) => a.min - b.min
    )

    // Coverting English Numbers to Bengali
    const toBanglaNumber = (num: string) => {
        const covertNum = parseFloat(num);
        return new Intl.NumberFormat('bn-BD', {
            minimumFractionDigits: 2,
            maximumFractionDigits: 2,
            trailingZeroDisplay: 'stripIfInteger'
        }).format(covertNum);
    };


    return (
        <div>
            <div className="overflow-x-auto border border-base-300 rounded-2xl">
                <table className="table table-zebra overflow-x-auto [&_tbody_tr:nth-child(even)]:bg-[#F0F5F0] ">
                    {/* head */}
                    <thead>
                        <tr className="text-base-content/70 font-light">
                            <th>বাজার</th>
                            <th>বিভাগ</th>
                            <th>সর্বনিম্ন</th>
                            <th>সর্বাধিক</th>
                            <th>গড়</th>
                        </tr>
                    </thead>
                    <tbody>
                        {/* row 1 */}
                        {
                            sortedMarketPrices.map(
                                (market, idx) => 
                                <tr key={idx}>
                                    <td>
                                        {market.market}
                                    </td>

                                    <td>
                                        {market.division}
                                    </td>

                                    <td>
                                        { `${toBanglaNumber( market.min.toString() )} টাকা` }
                                    </td>

                                    <td>
                                        { `${toBanglaNumber( market.max.toString() )} টাকা` }
                                    </td>

                                    <td>
                                        { 
                                            toBanglaNumber( 
                                                ((market.max + market.min) / 2)
                                                .toString() 
                                            ) 
                                        }
                                    </td>
                                </tr> 
                            )
                        }
                    </tbody>
                </table>
            </div>
        </div>
    );
}

export default ProductMarketTable