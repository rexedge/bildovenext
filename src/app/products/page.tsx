import { buildMetadata } from '@/lib/seo';
import ProductList from '@/components/product-page/products';
import Hero from '@/components/ui/hero';
import { Metadata } from 'next';
import React from 'react';

export const metadata = buildMetadata({
	title: 'Life Insurance & Financial Products',
	description:
		'Explore life insurance, indexed universal life (IUL), mortgage protection and retirement solutions from Bildove Financial Services.',
	path: '/products',
});

export default function Products() {
	return (
		<main className='flex min-h-screen flex-col'>
			<Hero
				title='Our Products'
				description=''
				image='/products.jpg'
			/>
			<ProductList />
		</main>
	);
}
