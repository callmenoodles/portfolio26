<script lang="ts">
  import LogoLinkedIn from '@iconify-svelte/ion/logo-linkedin';
  import LogoGitHub from '@iconify-svelte/ion/logo-github';
  import { m } from '#lib/paraglide/messages.js';
  import Typed from 'typed.js';
  import { onDestroy, onMount } from 'svelte';
  import details from '#lib/data/details.json';

  let titleElement: HTMLElement;
  let typed: Typed | null = null;
  let titles = [m.software(), m.websites(), m.games()];
  let heroTitleInitialElement: HTMLElement;

  onMount(() => {
    typed = new Typed(titleElement, {
      strings: titles,
      loop: true,
      typeSpeed: 50,
      backSpeed: 40,
      showCursor: false,
      backDelay: 900,
      onStringTyped: (i) => {
        if (i === 0) {
          heroTitleInitialElement.style.display = 'none';
          titleElement.style.display = 'flex';
        }
      }
    });
  });

  onDestroy(() => {
    typed?.destroy();
  });
</script>

<main class="container">
  <div class="hero-inner">
    <p class="hero-subtitle">{m.subtitle()}</p>
    <h1
      class="hero-title hero-title-initial"
      bind:this={heroTitleInitialElement}
      style="display: flex"
    >
      {titles[0]}
    </h1>
    <!-- svelte-ignore a11y_missing_content -->
    <h1 class="hero-title" bind:this={titleElement} style="display: none"></h1>
    <p class="hero-description">
      {m.description()} <a href={`mailto:${details.email}`} class="highlight">{details.email}</a>.
    </p>
    <div class="hero-links">
      <a href="https://linkedin.com" aria-label="LinkedIn" rel="noreferrer">
        <LogoLinkedIn height="1.8em" />
      </a>
      <a href="https://github.com/callmenoodles" aria-label="LinkedIn" rel="noreferrer">
        <LogoGitHub height="1.8em" />
      </a>
    </div>
  </div>
</main>

<style>
  main {
    display: flex;
    align-items: center;
    flex: 1;
    padding-bottom: 104px;
  }

  .container {
    @media (max-width: 640px) {
      width: 80%;
    }
  }

  .hero-inner {
    max-width: 512px;
    overflow: visible;
    position: relative;

    @media (max-width: 640px) {
      width: 100%;
    }
  }

  .hero-inner::before {
    content: '';
    position: absolute;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
    width: 50rem;
    height: 50rem;
    background: radial-gradient(circle at center, rgba(160, 160, 160, 0.15), transparent 70%);
    z-index: -1;
  }

  .hero-subtitle {
    text-transform: uppercase;
    font-size: 1.1em;
    font-weight: 600;
    color: var(--dim-text-color);
    margin: 0;

    @media (max-width: 640px) {
      font-size: 0.9em;
    }
  }

  .hero-title {
    text-transform: uppercase;
    font-size: 2.5rem;
    margin: 0;
    text-wrap: nowrap;

    /* Prevent Typed JS from resizing parent container */
    min-height: 1.4em;
    position: relative;
    top: 0.2rem;

    @media (min-width: 640px) {
      font-size: 3em;
    }

    @media (min-width: 768px) {
      font-size: 5em;
    }
  }

  .hero-description {
    color: var(--dim-text-color);
    font-size: 1.1em;
    margin-top: 0;

    @media (max-width: 640px) {
      font-size: 1em;
    }
  }

  .highlight {
    text-decoration: underline;
    transition: color var(--transition-duration) ease;
    cursor: pointer;
    color: var(--dim-text-color);
  }

  .highlight:hover {
    color: var(--primary-color);
  }

  .hero-links {
    display: flex;
    flex-direction: row;
    gap: 1em;
  }

  .hero-links a {
    color: var(--text-color);
    transition: color var(--transition-duration) ease;
  }

  .hero-links a:hover {
    color: var(--primary-color);
  }
</style>
