<script lang="ts">
  import type { Path } from '$app/types';
  import { resolve } from '$app/paths';
  import { page } from '$app/state';
  import { locales, localizeHref } from '#lib/paraglide/runtime.js';
  import favicon from '#lib/assets/favicon.ico';
  import '../app.css';

  let { children } = $props();
</script>

<svelte:head>
  <link rel="icon" href={favicon} />
  <title>Noodles - Developer Portfolio</title>
  <meta
    name="description"
    content="Welcome to my portfolio! I am a software engineer who builds and designs custom applications tailored to your specific needs."
  />
  <meta
    name="keywords"
    content="Noodles Services, Software Engineer, Web Developer, Web Design, callmenoodles, Freelance Developer, Portfolio, Developer Portfolio"
  />
  <meta name="author" content="Noodles" />
  <meta name="theme-color" content="#000000" />
  <meta name="creator" content="Noodles Services" />
  <meta name="publisher" content="Noodles Services" />

  <meta property="og:title" content="Noodles' Developer Portfolio" />
  <meta property="og:image" content="https://noodles.services/banner.jpg" />
  <meta property="og:url" content="https://www.noodles.services/" />
  <meta property="og:type" content="website" />
  <meta
    property="og:description"
    content="Welcome to my portfolio! I am a software engineer who builds and designs custom applications tailored to your specific needs."
  />
  <meta property="og:locale" content="en_US" />
</svelte:head>

{@render children()}

<div style="display:none">
  {#each locales as locale (locale)}
    <a
      href={resolve(localizeHref(page.url.pathname, { locale }) as Path)}
    >{locale}</a>
  {/each}
</div>
