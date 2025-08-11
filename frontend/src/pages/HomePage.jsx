//home.jsx
import { useEffect } from "react";
import CategoryItem from "../components/CategoryItem";
import { useProductStore } from "../stores/useProductStore";
import FeaturedProducts from "../components/FeaturedProducts";

const categories = [
	{ href: "/jeans", name: "Jeans", imageUrl: "/jeans.jpg" },
	{ href: "/t-shirts", name: "T-shirts", imageUrl: "/tshirts.jpg" },
	{ href: "/shoes", name: "Shoes", imageUrl: "/shoes.jpg" },
	{ href: "/glasses", name: "Glasses", imageUrl: "/glasses.png" },
	{ href: "/jackets", name: "Jackets", imageUrl: "/jackets.jpg" },
	{ href: "/suits", name: "Suits", imageUrl: "/suits.jpg" },
	{ href: "/bags", name: "Bags", imageUrl: "/bags.jpg" },
];

const HomePage = () => {
	const { fetchFeaturedProducts, products, isLoading } = useProductStore();

	useEffect(() => {
		fetchFeaturedProducts();
	}, [fetchFeaturedProducts]);

	return (
		<div className="relative min-h-screen bg-gradient-to-b from-gray-900 via-gray-800 to-black text-white overflow-hidden">
			
			{/* Hero Section */}
			<div className="relative z-10 max-w-7xl mx-auto px-6 py-20 text-center">
				<h1 className="text-5xl sm:text-6xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-teal-400 to-emerald-500 drop-shadow-lg">
					Discover Sustainable Fashion
				</h1>
				<p className="mt-4 text-xl text-gray-300 max-w-2xl mx-auto">
					Shop eco-friendly styles made for comfort, style, and the planet.
				</p>
			</div>

			{/* Categories Section */}
			<div className="max-w-7xl mx-auto px-6 py-10">
				<h2 className="text-3xl font-semibold text-teal-400 mb-6 text-center">
					Shop by Category
				</h2>
				<div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
					{categories.map((category) => (
						<div
							key={category.name}
							className="transform hover:scale-105 transition duration-300 hover:shadow-lg hover:shadow-teal-500/30 rounded-xl overflow-hidden"
						>
							<CategoryItem category={category} />
						</div>
					))}
				</div>
			</div>

			{/* Featured Products Section */}
			<div className="max-w-7xl mx-auto px-6 py-16">
				<h2 className="text-3xl font-semibold text-emerald-400 mb-6 text-center">
					Featured Products
				</h2>
				{!isLoading && products.length > 0 ? (
					<FeaturedProducts featuredProducts={products} />
				) : (
					<p className="text-center text-gray-400">Loading featured products...</p>
				)}
			</div>
		</div>
	);
};

export default HomePage;
