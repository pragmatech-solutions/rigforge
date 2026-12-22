import Link from 'next/link';
import {
	listProducts,
	listProductsInputSchema,
} from '@/catalogue/backend/list-products';
import { listCategories } from '@/catalogue/backend/list-categories';
import { CategoryGrid } from '@/catalogue/frontend/category-grid';
import { ProductCard } from '@/common/components/product-card';
import { FrequentQuestions } from './components/frequent-questions';
import { Hero } from './components/hero';
import { ProductSection } from './components/product-section';

const defaultInput = listProductsInputSchema.parse({});

export function Home() {
	const prebuilts = listProducts(defaultInput, { category: 'prebuilts' }).items;
	const deals = listProducts(
		{ ...defaultInput, sort: 'discount' },
		{ onSale: true },
	).items;

	return (
		<>
			<Hero />
			<ProductSection
				title="Built, tested, ready to plug in"
				linkLabel="See all prebuilt PCs"
				href="/prebuilts"
			>
				{[prebuilts[1], prebuilts[4], prebuilts[6]].map((product) => (
					<ProductCard key={product.slug} product={product} />
				))}
			</ProductSection>
			<section className="page-width mt-20">
				<h2 className="heading mb-6 text-2xl sm:text-3xl">Shop by category</h2>
				<CategoryGrid
					categories={listCategories(['parts', 'gear']).slice(0, 8)}
				/>
				<Link
					href="/shop"
					className="mt-5 inline-block font-semibold text-primary underline underline-offset-4"
				>
					See every category
				</Link>
			</section>
			<ProductSection
				title="Biggest discounts"
				linkLabel="See all deals"
				href="/sale"
			>
				{deals.slice(0, 3).map((product) => (
					<ProductCard key={product.slug} product={product} />
				))}
			</ProductSection>
			<FrequentQuestions />
		</>
	);
}
