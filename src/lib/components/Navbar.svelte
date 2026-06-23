<script lang="ts">
  import logo from '$lib/assets/logo.png';
  import { m } from '$lib/paraglide/messages.js';
  import { animateScroll } from 'svelte-scrollto-element';
</script>

<nav class="container">
  <div class="nav-inner">
    <img class="nav-logo" src={logo} alt="Noodles Services Logo" />
    <div class="nav-links">
      <a on:click={() => animateScroll.scrollTo({ element: '#biography' })}>{m.biography()}</a>
      <a on:click={() => animateScroll.scrollTo({ element: '#services' })}>{m.services()}</a>
      <a on:click={() => animateScroll.scrollTo({ element: '#projects' })}>{m.projects()}</a>
      <a href="#">{m.blog()}</a>
      <a href="#">{m.contact()}</a>
    </div>
  </div>
</nav>

<style>
  .nav-inner {
    display: flex;
    flex-direction: row;
    align-items: center;
    justify-content: space-between;
    padding: 2rem 0;
  }

  .nav-logo {
    max-width: 2.3rem;
  }

  .nav-links {
    display: inline-block;
    margin: 0 -1em;
  }

  .nav-links:hover a {
    color: var(--dim-text-color);
  }

  .nav-links a {
    position: relative;
    text-transform: uppercase;
    text-decoration: none;
    color: var(--text-color);
    font-size: 1.1rem;
    font-weight: 600;
    padding: 1em 0.8em;
    transition: color var(--transition-duration) ease;
  }

  .nav-links a:hover {
    color: var(--text-color);
  }

  .nav-links a::after {
    content: '';
    width: 50%;
    height: 1px;
    position: absolute;
    bottom: 0.7em;
    left: 0;
    opacity: 0;
    transition: opacity var(--transition-duration) ease;
  }

  .nav-links a:hover::after {
    content: '';
    width: 100%;
    height: 1px;
    background: linear-gradient(to right, transparent 10%, var(--primary-color), transparent 90%);
    position: absolute;
    bottom: 0.7em;
    left: 0;
    opacity: 100%;
  }
</style>
