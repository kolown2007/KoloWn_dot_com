import { error } from '@sveltejs/kit';
import { GITHUB_TOKEN } from '$env/static/private';
import type { RequestHandler } from './$types';

export const GET: RequestHandler = async ({ url, fetch }) => {
    const response = await fetch('https://api.github.com/repos/kolown2007/Notes/contents/Projects?ref=main', {
        headers: {
            Authorization: `token ${GITHUB_TOKEN}`,
            Accept: 'application/vnd.github.v3+json',
            'User-Agent': 'SvelteApp'
        }
    });

    if (!response.ok) {
        console.error('Sitemap GitHub error:', response.status, response.statusText);
        error(502, 'Unable to generate sitemap');
    }

    const files = await response.json();
    if (!Array.isArray(files)) {
        console.error('Unexpected GitHub projects response');
        error(502, 'Unable to generate sitemap');
    }

    const slugs = new Set<string>(
        files
            .filter(file => file.type === 'file' && typeof file.name === 'string' && /\.(md|markdown)$/i.test(file.name))
            .map(file => file.name.replace(/\.(md|markdown)$/, '') || file.name)
    );

    const sitemap = `<?xml version="1.0" encoding="UTF-8" ?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
    <url>
        <loc>${url.origin}/</loc>
    </url>
    ${Array.from(slugs).map(slug => `
    <url>
        <loc>${url.origin}/projects/${encodeURIComponent(slug)}</loc>
    </url>`).join('')}
</urlset>`.trim();

    return new Response(sitemap, {
        headers: {
            'Content-Type': 'application/xml',
            'Cache-Control': 'max-age=0, s-maxage=3600'
        }
    });
};
