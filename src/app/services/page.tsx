import { buildMetadata } from '@/lib/seo';
import ServiceList from '@/components/services-page/services';
import Hero from '@/components/ui/hero';
import { SERVICE_PAGES } from '@/data/service-pages';
import Link from 'next/link';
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
			<section className='container mx-auto px-6 pb-24'>
				<h2 className='font-display text-3xl md:text-4xl'>
					Service guides
				</h2>
				<ul className='mt-6 grid gap-4 md:grid-cols-2'>
					{SERVICE_PAGES.map((s) => (
						<li key={s.slug}>
							<Link
								href={`/services/${s.slug}`}
								className='block rounded-2xl border border-border/60 bg-card/40 p-6 transition-colors hover:border-primary/60'
							>
								<h3 className='font-display text-xl'>{s.name}</h3>
								<p className='mt-2 text-sm text-muted-foreground'>
									{s.metaDescription}
								</p>
							</Link>
						</li>
					))}
				</ul>
			</section>
		</main>
	);
}
