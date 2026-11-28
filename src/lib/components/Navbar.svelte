<script lang="ts">
  import { resolve } from '$app/paths';
  import logo from '#lib/assets/logo.png';
  import { m } from '#lib/paraglide/messages.js';
  import { smoothScrollTo } from '#lib/helpers';
  import HamburgerIcon from '@iconify-svelte/quill/hamburger';
  import EscapeIcon from '@iconify-svelte/quill/escape';

  let hamburgerMenu: HTMLElement;
  let isHamburgerOpened: boolean = $state(false);

  function toggleHamburgerMenu() {
    isHamburgerOpened = !isHamburgerOpened;

    if (isHamburgerOpened) {
      hamburgerMenu.style.opacity = '100';
      document.documentElement.style.overflow = 'hidden';
    } else {
      hamburgerMenu.style.opacity = '0';
      document.body.style.overflow = 'auto';
      document.documentElement.style.overflow = 'auto';
    }
  }
</script>

<nav class="container">
  <div class="nav-inner">
    <img class="nav-logo" src={logo} alt="Noodles Services Logo" />
    <div class="nav-links">
      <button onclick={() => smoothScrollTo('#biography')}>{m.biography()}</button>
      <!-- <button onclick={() => smoothScrollTo('#services')}>{m.services()}</button> -->
      <button onclick={() => smoothScrollTo('#projects')}>{m.projects()}</button>
      <a href={resolve('blog')}>{m.blog()}</a>
      <button onclick={() => smoothScrollTo('#footer')}>{m.contact()}</button>
    </div>

    <button class="hamburger" onclick={toggleHamburgerMenu}>
      {#if isHamburgerOpened}
        <EscapeIcon color="var(--text-color)" height="2.5em" />
      {:else}
        <HamburgerIcon color="var(--text-color)" height="2.5em" />
      {/if}
    </button>

    <div class="m-nav" id="hamburger-menu" bind:this={hamburgerMenu}>
      <button
        onclick={() => {
          toggleHamburgerMenu();
          smoothScrollTo('#biography');
        }}
      >
        {m.biography()}
      </button>
      <!-- <button
        onclick={() => {
          toggleHamburgerMenu();
          smoothScrollTo('#services');
        }}>{m.services()}</button
      > -->
      <button
        onclick={() => {
          toggleHamburgerMenu();
          smoothScrollTo('#projects');
        }}
      >
        {m.projects()}
      </button>

      <a href={resolve('blog')} onclick={toggleHamburgerMenu}>{m.blog()}</a>

      <button
        onclick={() => {
          toggleHamburgerMenu();
          smoothScrollTo('#footer');
        }}
      >
        {m.contact()}
      </button>
    </div>
  </div>
</nav>

<style>
  .m-nav {
    display: flex;
    flex-direction: column;
    gap: 1em;
    justify-content: center;
    align-items: center;
    min-width: 100vw;
    min-height: 100vh;
    position: absolute;
    top: 0;
    left: 0;
    z-index: 10;
    background-color: #000000;
    opacity: 0;
    transition: opacity var(--transition-duration) ease;

    @media (min-width: 768px) {
      pointer-events: none;
    }
  }

  .m-nav a,
  .m-nav button {
    font-size: 1.4em;
  }

  .hamburger {
    background: none;
    border: none;
    z-index: 20;

    @media (min-width: 768px) {
      display: none;
    }
  }

  .container {
    @media (max-width: 1024px) {
      width: 80%;
    }
  }

  .nav-inner {
    display: flex;
    flex-direction: row;
    align-items: center;
    justify-content: space-between;
    padding: 2rem 0;
  }

  .nav-links {
    @media (max-width: 768px) {
      display: none;
    }
  }

  .nav-logo {
    max-width: 2.3rem;
  }
</style>
