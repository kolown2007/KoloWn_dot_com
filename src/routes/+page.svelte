<script lang="ts">
    import type { PageData } from './$types';
    import * as Card from "$lib/components/ui/card";
    import { page } from '$app/state';
    export let data: PageData;
</script>

<svelte:head>
    <title>KoloWn Archive </title>
    <meta name="description" content="KoloWn Archive Page. KoloWn is a 2018 Ateneo Arts Awardee and 2021 recipient of the Thirteen Artists Awards. They work on the public physical space and of the internet.">
    <meta name="keywords" content="KoloWn, Archive, Art, Public Space, Internet, Ateneo Arts Awardee, Thirteen Artists Awards">
    <meta property="og:title" content="KoloWn Archive Page">
    <meta property="og:description" content="This is a site that archives the works and art practice of KoloWn. You can view the past works here.">
    <meta property="og:image" content="https://archive.kolown.net/wp-content/uploads/2024/02/p1sonet-1.png">
    <meta property="og:url" content={page.url.origin + page.url.pathname}>
    <link rel="canonical" href={page.url.origin + page.url.pathname}>
    <meta name="twitter:card" content="summary_large_image">
</svelte:head>

<main class="mx-auto max-w-6xl bg-black px-4 py-6 font-mono text-lg leading-relaxed text-white sm:px-6 lg:px-8">
  <header class="mb-8">
    <h1 class="text-2xl font-bold text-red-200 sm:text-3xl">KoloWn Archive</h1>
    <p class="mt-3 max-w-3xl text-base text-neutral-300">
      An archive of KoloWn's art practice across outdoor spaces, indoor spaces, and the internet.
    </p>
  </header>

  <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {#if data.files && data.files.length > 0}
          {#each data.files as project}
              <Card.Root class="bg-neutral-900 overflow-hidden border-2 border-red-950 transition-all duration-300 hover:shadow-lg hover:shadow-teal-900/20">
                  <div class="relative h-72">
                      <a href=/projects/{project.url} rel="noopener noreferrer" class="block w-full h-full">
                          {#if project.featuredImage}
                              <img src={project.featuredImage} alt={project.title} class="w-full h-full object-cover" />
                          {:else}
                              <div class="w-full h-full bg-neutral-800 flex items-center justify-center">
                                  <span class="text-gray-500">No image</span>
                              </div>
                          {/if}
                          {#if project.status}
                              <div class="absolute top-0 left-0 p-3">
                                  <span class="inline-block bg-black/70 text-teal-300 text-xs uppercase tracking-wide px-2 py-1 rounded-sm">
                                      {project.status}
                                  </span>
                              </div>
                          {/if}
                          <div class="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 via-black/50 to-transparent h-1/4 flex items-end">
                              <div class="p-3 w-full">
                                  <h3 class="text-teal-500 font-medium truncate">{project.title}</h3>
                              </div>
                          </div>
                      </a>
                  </div>
              </Card.Root>
          {/each}
      {:else}
          <div class="col-span-full text-center py-10">
              <p>{data.loadError ? 'Unable to load projects. Please try again later.' : 'No projects found.'}</p>
          </div>
      {/if}
  </div>
</main>