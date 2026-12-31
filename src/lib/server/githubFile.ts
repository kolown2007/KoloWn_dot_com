import { error } from '@sveltejs/kit';
import { GITHUB_TOKEN } from '$env/static/private';

export async function loadGithubFile(fetch: typeof globalThis.fetch, directories: string[], requestedName: string) {
  const filename = /\.(md|markdown)$/i.test(requestedName) ? requestedName : `${requestedName}.md`;
  const filenames = filename.endsWith('.md')
    ? [filename, filename.replace(/\.md$/, '.markdown')]
    : [filename];

  for (const name of filenames) {
    for (const directory of directories) {
      let response: Response;
      try {
        response = await fetch(`https://api.github.com/repos/kolown2007/Notes/contents/${directory}/${encodeURIComponent(name)}?ref=main`, {
          headers: {
            Authorization: `token ${GITHUB_TOKEN}`,
            Accept: 'application/vnd.github.v3+json',
            'User-Agent': 'SvelteApp'
          }
        });
      } catch (cause) {
        console.error('Error fetching file from GitHub:', cause);
        error(502, 'Unable to load content from GitHub');
      }

      if (response.status === 404) continue;
      if (!response.ok) {
        console.error('GitHub API error:', response.status, response.statusText);
        error(502, 'Unable to load content from GitHub');
      }

      const file = await response.json();
      if (file.type !== 'file' || typeof file.content !== 'string' || file.encoding !== 'base64') {
        console.error('Unexpected GitHub file response:', directory, name);
        error(502, 'Unable to load content from GitHub');
      }

      const binary = atob(file.content);
      const bytes = Uint8Array.from(binary, character => character.charCodeAt(0));
      return {
        name: file.name,
        path: file.path,
        content: new TextDecoder('utf-8').decode(bytes),
        html_url: file.html_url,
        type: file.type
      };
    }
  }

  error(404, 'File not found');
}
