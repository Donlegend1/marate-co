import { Head } from '@inertiajs/react';

/**
 * Per-page SEO tags. Every page passes its own title/description so search
 * engines get distinct, relevant metadata instead of one generic tag set.
 */
export default function Seo({ title, description, path = '' }) {
    const url = `${import.meta.env.VITE_APP_URL ?? ''}${path}`;
    const siteName = "Marete & Co Realty";

    return (
        <Head title={title}>
            <meta name="description" content={description} />
            {path && <link rel="canonical" href={url} />}
            <meta property="og:title" content={`${title} — ${siteName}`} />
            <meta property="og:description" content={description} />
            {path && <meta property="og:url" content={url} />}
            <meta property="og:site_name" content={siteName} />
            <meta property="og:type" content="website" />
        </Head>
    );
}
