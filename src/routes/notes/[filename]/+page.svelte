<script lang="ts">
  import { page } from '$app/state';
  import type { PageData } from './$types';
  import { marked } from 'marked';

  let { data }: { data: PageData } = $props();
  const file = $derived(data.file);
  let notesOpen = $state(false);
  let search = $state('');
  const filteredNotes = $derived(
    data.notes.filter((note) => note.title.toLowerCase().includes(search.trim().toLowerCase()))
  );

  const isMarkdown = $derived(file?.name?.endsWith('.md') || file?.name?.endsWith('.markdown'));
  const frontmatter = $derived(file?.frontmatter ?? {});
  const renderedContent = $derived(file?.body ? marked.parse(file.body, { breaks: true, gfm: true }) : '');
  const title = $derived(
    frontmatter.title ||
    (file?.name ? file.name.replace(/\.md$|\.markdown$/i, '') : 'Note')
  );

  const metaDescription = $derived(
    frontmatter.description ||
    `Notes and observations for ${title}.`
  );

  const jsonLd = $derived({
    '@context': 'https://schema.org',
    '@type': 'Article',
    name: title,
    description: metaDescription,
    url: `${page.url.origin}${page.url.pathname}`,
    datePublished: frontmatter.date || undefined,
    dateModified: frontmatter.lastmod || frontmatter.date || undefined,
    keywords: Array.isArray(frontmatter.tags) ? frontmatter.tags.join(', ') : undefined
  });
</script>

<svelte:head>
  <title>{title} | Notes</title>
  <meta name="description" content={metaDescription} />
  <link rel="canonical" href="{page.url.origin}{page.url.pathname}" />
  <meta property="og:title" content={title} />
  <meta property="og:description" content={metaDescription} />
  <meta property="og:type" content="article" />
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content={title} />
  <meta name="twitter:description" content={metaDescription} />
  {@html `<script type="application/ld+json">${JSON.stringify(jsonLd)}</script>`}
</svelte:head>

<div class="mx-auto flex max-w-[1200px] flex-col gap-6 p-4 font-mono lg:flex-row">
  <aside class="shrink-0 lg:sticky lg:top-4 lg:w-56 lg:self-start">
    <nav aria-label="Notes">
      <a href="/notes" class="hidden text-sm font-bold uppercase tracking-[0.2em] text-red-400 hover:text-red-200 lg:block">
        Notes
      </a>
      <button
        type="button"
        aria-expanded={notesOpen}
        aria-controls="notes-navigation"
        onclick={() => (notesOpen = !notesOpen)}
        class="flex w-full items-center justify-between text-sm font-bold uppercase tracking-[0.2em] text-red-400 hover:text-red-200 lg:hidden"
      >
        <span>Notes</span>
        <span class="text-xs">{notesOpen ? 'Hide' : 'Show'}</span>
      </button>
      <div id="notes-navigation" class:hidden={!notesOpen} class="lg:block">
        <a href="/notes" class="mt-3 inline-block text-xs text-red-400 hover:text-red-200 lg:hidden">All notes</a>
        <label for="notes-search" class="sr-only">Search notes</label>
        <input
          id="notes-search"
          type="search"
          bind:value={search}
          placeholder="Search notes"
          class="mt-3 w-full rounded border border-neutral-700 bg-transparent px-3 py-2 text-sm text-neutral-200 placeholder:text-neutral-500 focus:border-red-400 focus:outline-none"
        />
        {#if filteredNotes.length}
          <ul class="mt-3 max-h-48 space-y-1 overflow-y-auto lg:max-h-[calc(100vh-10rem)]">
            {#each filteredNotes as note}
              <li>
                <a
                  href={note.url}
                  aria-current={note.name === file.name ? 'page' : undefined}
                  onclick={() => (notesOpen = false)}
                  class={`block break-words border-l-2 py-2 pl-3 text-sm transition-colors ${note.name === file.name ? 'border-red-400 text-red-200' : 'border-transparent text-neutral-400 hover:text-red-300'}`}
                >
                  {note.title}
                </a>
              </li>
            {/each}
          </ul>
        {:else}
          <p class="mt-3 text-sm text-neutral-400">{data.notes.length ? 'No matching notes.' : 'No notes found.'}</p>
        {/if}
      </div>
    </nav>
  </aside>

<article class="min-w-0 max-w-[900px] flex-1 text-white">
  {#if file.type === 'file'}
    <header class="mb-8 border-b border-neutral-800 pb-6">
      <p class="mb-2 text-xs uppercase tracking-[0.2em] text-orange-400">Note</p>
      <h1 class="text-3xl font-bold text-orange-300">{title}</h1>

      {#if frontmatter.date || frontmatter.lastmod}
        <p class="mt-3 text-sm text-neutral-400">
          {frontmatter.date ? `Published ${frontmatter.date}` : ''}
          {frontmatter.lastmod && frontmatter.date !== frontmatter.lastmod ? ` · Updated ${frontmatter.lastmod}` : ''}
        </p>
      {/if}

      {#if Array.isArray(frontmatter.topics) && frontmatter.topics.length}
        <div class="mt-4 flex flex-wrap gap-2">
          {#each frontmatter.topics as topic}
            <span class="rounded-full border border-neutral-700 bg-neutral-900 px-2 py-1 text-xs uppercase tracking-wide text-neutral-300">
              {topic}
            </span>
          {/each}
        </div>
      {/if}
    </header>

    {#if isMarkdown}
      <div class="prose max-w-none text-neutral-200">
        {@html renderedContent}
      </div>
    {:else}
      <pre class="overflow-x-auto whitespace-pre-wrap text-sm text-neutral-300">{file.content}</pre>
    {/if}
  {:else}
    <p>This is a directory. Please select a note.</p>
  {/if}
</article>
</div>

<style>
  :global(.prose) {
    white-space: pre-wrap;
    word-wrap: break-word;
    font-family: 'Google Sans Code', 'Space Mono', ui-monospace, SFMono-Regular, Menlo, Monaco, 'Roboto Mono', 'Courier New', monospace;
  }

  :global(.prose h1),
  :global(.prose h2),
  :global(.prose h3),
  :global(.prose h4) {
    color: #fbbf24;
    margin-top: 1.5em;
    margin-bottom: 0.75em;
    font-weight: 700;
  }

  :global(.prose p),
  :global(.prose li),
  :global(.prose blockquote) {
    color: #e5e5e5;
    line-height: 1.7;
  }

  :global(.prose a) {
    color: #fca5a5;
    text-decoration: underline;
  }

  :global(.prose code) {
    background: rgba(255, 255, 255, 0.06);
    padding: 0.15em 0.4em;
    border-radius: 0.25rem;
    color: #fef3c7;
  }

  :global(.prose pre) {
    background: #111827;
    border: 1px solid #374151;
    border-radius: 0.5rem;
    overflow-x: auto;
    padding: 1rem;
  }
</style>
