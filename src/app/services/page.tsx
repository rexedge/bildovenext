import { buildMetadata } from '@/lib/seo';
import ServiceList from '@/components/services-page/services';
import Hero from '@/components/ui/hero';
import { Metadata } from 'next';
import React from 'react';

export const metadata = buildMetadata({
	title: 'Financial Services',
	description:
		'Income protection, retirement planning, legacy planning and financial education from licensed professionals at Bildove Financial Services.',
	path: '/services',
});

export default function Services() {
	return (
		<main className='flex min-h-screen flex-col'>
			<Hero
				title='Our Services'
				description=''
				image='/services.jpg'
			/>
			<ServiceList />
		</main>
	);
}
