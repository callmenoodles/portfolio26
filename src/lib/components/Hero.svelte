<script lang="ts">
  import LogoLinkedIn from '@iconify-svelte/ion/logo-linkedin';
  import LogoGitHub from '@iconify-svelte/ion/logo-github';
  import { m } from '$lib/paraglide/messages';
</script>

<main class="container">
  <div class="hero-inner">
    <p class="hero-subtitle">{m.subtitle()}</p>
    <h1 class="hero-title">{m.software()}</h1>
    <p class="hero-description">{m.description()}</p>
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

  .hero-inner {
    max-width: 512px;
    overflow: visible;
    position: relative;
  }

  .hero-inner::before {
    content: '';
    position: absolute;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
    width: 50rem;
    height: 50rem;
    background: radial-gradient(circle at center, rgba(150, 150, 150, 0.15), transparent 70%);
    z-index: -1;
  }

  .hero-subtitle {
    text-transform: uppercase;
    font-size: 1.1em;
    font-weight: 600;
    color: var(--dim-text-color);
    margin: 0;
  }

  .hero-title {
    text-transform: uppercase;
    font-size: 5rem;
    margin: 0;
  }

  .hero-description {
    color: var(--dim-text-color);
    font-size: 1.1em;
    margin-top: 0;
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

  .light {
    position: relative;
    inset: 0;
    z-index: 1;
    background: radial-gradient(
      512px circle at 500px 500px,
      rgba(200, 200, 200, 0.2),
      transparent 50%
    );
  }
</style>
