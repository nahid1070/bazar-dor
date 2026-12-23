import HeroSection from "@/components/homepage/HeroSection";
import ProductCard from "@/components/homepage/ProductCard";
import { Products } from "@/type/products.type";

export default async function Home() {

	// Fetching All Products
	const res = await fetch('https://openapi.programming-hero.com/api/bazardor/products');
	const productData:Products[] = await res.json();
  
  return (
	<>
	{/* Hero Section */}
    <HeroSection />

	{/*  */}
	<section>
		<div>
			<h2 className="text-2xl font-medium mb-2">▲ আজ দাম বেড়েছে</h2>
		</div>

		<div className="grid grid-cols-3 gap-5">
			{
				productData.slice(0, 6).map(
					product => <ProductCard key={product.id} product={product} />
				)
			}
		</div>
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
