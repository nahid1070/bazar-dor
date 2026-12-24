import Link from "next/link";

interface BreadCrubmsProps {
    productCategoryName: string;
    activeProduct: string;
    productCategorySlug: string;
}

function BreadCrubms( {productCategoryName, activeProduct, productCategorySlug} : BreadCrubmsProps ) {

    return(
        <div className="breadcrumbs text-sm">
            <ul>
                <li>
                    <Link href={'/'}>হোম</Link>
                </li>

                <li><Link href={`/category/${productCategorySlug}`}>{productCategoryName}</Link></li>

                <li>{activeProduct}</li>

            </ul>
        </div>
    );
}

export default BreadCrubms;