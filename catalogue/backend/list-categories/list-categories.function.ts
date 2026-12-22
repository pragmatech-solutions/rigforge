import { products } from '@/catalogue/backend/data';
import { categories, type CategoryGroup } from '@/common/constants/categories';
import type { CategorySummary } from './list-categories.type';

export function listCategories(groups: CategoryGroup[]): CategorySummary[] {
	return categories
		.filter((category) => groups.includes(category.group))
		.map((category) => ({
			...category,
			productCount: products.filter(
				(product) => product.category === category.slug,
			).length,
		}));
}
