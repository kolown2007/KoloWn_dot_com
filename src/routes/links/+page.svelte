<script lang="ts">
  const links = [
    { label: 'KoloWn App', href: 'https://kolown.net/' },
    { label: 'KoloWn IG', href: 'https://www.instagram.com/kolown/' },
    { label: 'Mission Control', href: 'https://missioncontrol.kolown.net/' },
    { label: 'Random Asia', href: 'https://p1sonet.kolown.net/' },
    { label: 'PH Collagian 2026', href: 'https://p1sonet.kolown.net/ph_collagian' },
    { label: 'Blind Obedience', href: 'https://p1sonet.kolown.net/blindobedience' },
    { label: 'Walay Katapusan', href: 'https://p1sonet.kolown.net/walaykatapusan' },
    { label: 'ChronoEscape', href: 'https://chronoescape.kolown.net/' },
    { label: 'CyberPurok', href: 'https://cyberpurok.lowbandwidthdreams.com/' },
    { label: 'Colors of the Wind', href: 'https://kolown2007.github.io/colors_of_the_wind/' }
  ];
</script>

<svelte:head>
  <title>Links | KoloWn</title>
  <meta name="description" content="Links related to KoloWn." />
</svelte:head>

<main class="min-h-screen w-full bg-black font-mono text-red-300">
  <div class="mx-auto max-w-2xl px-4 py-6 sm:px-6 lg:px-8">
    <header class="mb-6">
      <h1 class="text-2xl font-bold text-red-200 sm:text-3xl">Links</h1>
    </header>

    <ul class="space-y-3">
      {#each links as link}
        <li>
          <a
            href={link.href}
            target="_blank"
            rel="noopener noreferrer"
            class="inline-flex items-center gap-2 text-red-300 underline decoration-red-900 underline-offset-4 transition-colors hover:text-red-100"
          >
            {link.label}
          </a>
        </li>
      {/each}
    </ul>
  </div>
</main>
