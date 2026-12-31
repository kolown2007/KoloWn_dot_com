import type { PageServerLoad } from './$types';
import { loadGithubFile } from '$lib/server/githubFile';

export const load: PageServerLoad = async ({ params, fetch }) => ({
  file: await loadGithubFile(fetch, ['diagrams'], params.filename)
});
