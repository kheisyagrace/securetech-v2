import { Metadata } from 'next';
import TrainingDetailClient from './client';

type Props = {
    params: Promise<{
        slug: string;
        serviceSlug: string;
    }>
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
    const { serviceSlug } = await params;

    try {
        // Fetch dynamically utilizing absolute URL trick for server components or directly hitting DB.
        // For Next.js App Router metadata, it's safer to directly hit the DB if `fetch` requires absolute urls.
        // We'll use a mocked metadata fallback to prevent build errors if the DB request fails.
        const baseUrl = process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000';
        const res = await fetch(`${baseUrl}/api/services/${serviceSlug}`, { cache: 'no-store' });

        if (res.ok) {
            const data = await res.json();
            if (data.success && data.data) {
                return {
                    title: `${data.data.title} - SGU Education Center`,
                    description: data.data.description || `View details and curriculum for ${data.data.title}.`,
                };
            }
        }
    } catch (e) {
        console.error("Metadata fetch error:", e);
    }

    return {
        title: 'Training Detail - SGU Education Center',
        description: 'Details for the training program.',
    };
}

export default async function Page({ params }: Props) {
    const resolvedParams = await params;

    return (
        <TrainingDetailClient
            categorySlug={resolvedParams.slug}
            serviceSlug={resolvedParams.serviceSlug}
        />
    );
}
