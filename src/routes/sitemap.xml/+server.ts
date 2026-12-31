import { error } from '@sveltejs/kit';
import { GITHUB_TOKEN } from '$env/static/private';
import type { RequestHandler } from './$types';

export const GET: RequestHandler = async ({ url, fetch }) => {
    async function listFiles(paths: string[]) {
        for (const path of paths) {
            const response = await fetch(`https://api.github.com/repos/kolown2007/Notes/contents/${path}?ref=main`, {
                headers: {
                    Authorization: `token ${GITHUB_TOKEN}`,
                    Accept: 'application/vnd.github.v3+json',
                    'User-Agent': 'SvelteApp'
                }
            });

            if (response.status === 404 && paths.length > 1) continue;
            if (!response.ok) {
                console.error('Sitemap GitHub error:', response.status, response.statusText);
                error(502, 'Unable to generate sitemap');
            }

            const files = await response.json();
            if (!Array.isArray(files)) {
                console.error('Unexpected GitHub sitemap response:', path);
                error(502, 'Unable to generate sitemap');
            }
            return files;
        }
        console.error('Sitemap notes directory not found');
        error(502, 'Unable to generate sitemap');
    }

    const [projects, notes] = await Promise.all([listFiles(['Projects']), listFiles(['notes', 'Notes'])]);
    const getSlugs = (files: { type: string; name: string }[], stripExtension: (name: string) => string) => new Set<string>(
        files
            .filter(file => file.type === 'file' && typeof file.name === 'string' && /\.(md|markdown)$/i.test(file.name))
            .map(file => stripExtension(file.name) || file.name)
    );
    const projectSlugs = getSlugs(projects, name => name.replace(/\.(md|markdown)$/, ''));
    const noteSlugs = getSlugs(notes, name => name.replace(/\.(md|markdown)$/i, ''));
    const paths = [
        '/', '/shows', '/notes', '/links', '/projects',
        ...Array.from(projectSlugs, slug => `/projects/${encodeURIComponent(slug)}`),
        ...Array.from(noteSlugs, slug => `/notes/${encodeURIComponent(slug)}`)
    ];

    const sitemap = `<?xml version="1.0" encoding="UTF-8" ?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
    ${paths.map(path => `
    <url>
        <loc>${url.origin}${path}</loc>
    </url>`).join('')}
</urlset>`.trim();

    return new Response(sitemap, {
        headers: {
            'Content-Type': 'application/xml',
            'Cache-Control': 'max-age=0, s-maxage=3600'
        }
    });
};
