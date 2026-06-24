<script lang="ts">
  import Biography from '$lib/components/Biography.svelte';
  import Footer from '$lib/components/Footer.svelte';
  import Hero from '$lib/components/Hero.svelte';
  import Navbar from '$lib/components/Navbar.svelte';
  import Projects from '$lib/components/projects/Projects.svelte';
  import Services from '$lib/components/Services.svelte';
  import ChevronIcon from '@iconify-svelte/ion/chevron-down';
  import { animateScroll } from 'svelte-scrollto-element';

  let { data } = $props();
  let scrollY = $state(0);
  let scrollIndicator: HTMLElement;

  function hideScrollIndicator() {
    scrollIndicator.style.opacity = '0';
  }
</script>

<svelte:window on:scroll={hideScrollIndicator} bind:scrollY />

<div class="page main-page">
  <Navbar />
  <Hero />
  <button
    onclick={() => animateScroll.scrollTo({ element: '#biography' })}
    class="btn-scroll"
    bind:this={scrollIndicator}
  >
    <ChevronIcon height="2em" />
  </button>
</div>
<div class="page">
  <Biography />
  <Services />
  <Projects projects={data.projects} />
  <Footer details={data.details} />
</div>

<style>
  .page {
    display: flex;
    flex-direction: column;
    align-items: center;
  }

  .main-page {
    min-height: 100vh;
  }

  .btn-scroll {
    background: none;
    color: #303030;
    cursor: pointer;
    border: none;
    padding: 1em;
    transition: color var(--transition-duration) ease;
  }

  .btn-scroll:hover {
    color: var(--dim-text-color);
  }
</style>
