<!-- <script lang="ts">
	import '../app.css';
	let { children } = $props();
</script>

{@render children()} -->



<script lang="ts">
    import "../app.css";
    import { inject } from '@vercel/analytics'
     import { onNavigate } from '$app/navigation';
    import { page } from '$app/state';
  /** @type {{children?: import('svelte').Snippet}} */
  let { children } = $props();

const navigationLinks = [
  { href: '/', label: 'Home' },
  { href: '/shows', label: 'Shows' },
  { href: '/notes', label: 'Notes' },
  { href: '/links', label: 'Links' }
];

inject();

   //view transition
onNavigate((navigation) => {
	// @ts-ignore
	if (!document.startViewTransition) return;

	return new Promise((resolve) => {
		// @ts-ignore
		document.startViewTransition(async () => {
			resolve();
			await navigation.complete;
		});
	});
});
  </script>

  <header class="flex justify-center  w-full bg-black ">
    <nav aria-label="Main navigation" class="flex max-w-2xl items-center justify-center p-6 font-mono">
      {#each navigationLinks as link}
        {@const active = link.href === '/' ? page.url.pathname === '/' : page.url.pathname === link.href || page.url.pathname.startsWith(`${link.href}/`)}
        <a
          href={link.href}
          aria-current={active ? 'page' : undefined}
          class={`mx-2 border-b pb-1 transition-colors hover:text-red-100 ${active ? 'border-red-300 text-red-100' : 'border-transparent text-red-300'}`}
        >{link.label}</a>
      {/each}
    </nav>
  </header>



<style>
header {
	display: flex;
  transition: background-color 0.5s ease-in-out, color 0.5s ease-in-out;
	view-transition-name: header;
}

:global(body) {
  background-color: black;
}

</style>


  {@render children?.()}

