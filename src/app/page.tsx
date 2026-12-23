import HeroSection from "@/components/homepage/HeroSection";
import ProductCard from "@/components/homepage/ProductCard";
import TopDownProducts from "@/components/homepage/TopDownProducts";
import TopRaisesProducts from "@/components/homepage/TopRaisesProducts";
import { Products } from "@/type/products.type";

export default async function Home() {

	// Fetching All Products
	const res = await fetch('https://openapi.programming-hero.com/api/bazardor/products');
	const productData:Products[] = await res.json();
  
  return (
	<>
	{/* Hero Section */}
    <HeroSection />
	

	{/* Top Rising Products */}
	<section>
		<div>
			<h2 className="text-2xl font-medium mb-2 flex items-center gap-1">
				<span className="text-red-700 text-sm -mt-1"> ▲ </span> 
				আজ দাম বেড়েছে
			</h2>
		</div>

		<TopRaisesProducts productData={productData} />
	</section>


	{/* Top Down Products */}
	<section>
		<div>
			<h2 className="text-2xl font-medium mb-2 flex items-center gap-1">
				<span className="text-green-700 text-sm -mt-1"> ▲ </span> 
				আজ দাম কমেছে
			</h2>
		</div>

		<TopDownProducts productData={productData} />
	</section>


	{/* All Products */}
	<section>
		<div>
			<h2 className="text-2xl font-medium mb-2">সব পণ্য</h2>
		</div>

		<div className="grid grid-cols-3 gap-5">
			{
				productData.map(
					product => <ProductCard 
						key={product.id} 
						product={product} 
					/>
				)
			}
		</div>
	</section>
	</>
  );
}
