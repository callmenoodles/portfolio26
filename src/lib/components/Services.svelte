<script lang="ts">
  import type { Snippet } from 'svelte';
  import SectionTitle from './SectionTitle.svelte';
  import Badge from '#lib/components/Badge.svelte';
  import logo from '#lib/assets/logo.png';
  import ExternalLinkIcon from '@iconify-svelte/tabler/external-link';
  import { m } from '#lib/paraglide/messages.js';
  import { ParaglideMessage } from '@inlang/paraglide-js-svelte';
  import { AOS } from 'svelte-animate-on-scroll';
</script>

<section class="container" id="services">
  <div class="services-inner">
    <SectionTitle title={m.services()} />
    <div class="service-cards">
      <div class="service-card service-card-software" style="grid-area: a;">
        <img class="logo" src={logo} alt="Noodles Services Logo" />
        <h3 class="service-card-title">{m.software_dev()}</h3>
        <p class="service-card-text">
          <ParaglideMessage message={m.software_content}>
            {#snippet b({ children }: { children?: Snippet })}
              <b class="service-card-text-highlight">{@render children?.()}</b>
            {/snippet}
          </ParaglideMessage>
        </p>
        <div class="service-badges">
          <Badge text="SvelteKit" />
          <Badge text="React" />
          <Badge text="Next.js" />
          <Badge text="TypeScript" />
          <Badge text="Python" />
          <Badge text="Flutter" />
          <Badge text="Git" />
          <Badge text="Unity" />
          <Badge text="Godot" />
          <Badge text="SQL" />
          <Badge text="Go" />
          <Badge text="Linux" />
          <Badge text="Rust" />
        </div>
      </div>
      <AOS animate='slide-left' once={false} duration={300}><div class="service-card service-card-consult" style="grid-area: b;">
        <h3 class="service-card-title">{m.consultancy()}</h3>
        <p class="service-card-text">{m.consultancy_content()}</p>
      </div></AOS>
      <AOS animate="slide-left" once={false} duration={300} distance='36px'>
        <a class="service-card-link" href="https://translation.noodles.services">
          <div class="service-card service-card-localization" style="grid-area: e;">
            <div class="service-card-localization-top">
              <h3 class="service-card-title">{m.localization()}</h3>
              <div class="service-card-localization-icon">
                <ExternalLinkIcon height="1.3em" />
              </div>
            </div>
            <p class="service-card-text">
              <ParaglideMessage message={m.localization_content}>
                {#snippet b({ children }: { children?: Snippet })}
                  <b class="service-card-text-highlight">{@render children?.()}</b>
                {/snippet}
              </ParaglideMessage>
            </p>
          </div>
        </a>
      </AOS>
    </div>
  </div>
</section>

<style>
  .container {
    display: flex;
    justify-content: center;
    padding-bottom: var(--section-gap);
    width: 100%;
  }

  .services-inner {
    position: relative;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 1.5rem;
  }

  .services-inner::before {
    content: '';
    position: absolute;
    top: 50%;
    left: 50%;
    transform: translate(-60%, -45%);
    width: 50rem;
    height: 50rem;
    background: radial-gradient(circle at center, rgba(160, 160, 160, 0.15), transparent 70%);
    z-index: -1;
  }

  .service-cards {
    background-color: rgba(0, 0, 0, 0.2);
    display: grid;
    gap: 1rem;
    grid-template-areas:
      'a b'
      'a e';
    grid-template-columns: 36rem 21rem;

    @media (max-width: 1024px) {
      grid-template-areas: 'a' 'b' 'e';
      grid-template-columns: 36rem;
      grid-template-rows: 4fr 2fr 2fr;
    }

    @media (max-width: 640px) {
      display: flex;
      flex-direction: column;
      width: 90%;
    }
  }

  .service-card {
    border: 1px solid #161616;
    color: var(--text-color);
    border-radius: 8px;
    padding: 1.5rem;
    display: flex;
    flex-direction: column;
  }

  .service-card-link {
    text-decoration: none;
  }

  .logo {
    max-width: 2.5rem;
    margin-bottom: 1em;
  }

  .service-card-title {
    margin: 0;
    font-size: 1.3em;
  }

  .service-card-text {
    color: var(--dim-text-color);
    font-size: 1.1em;
    flex-grow: 1;
  }

  .service-card-text-highlight {
    color: #ccc;
  }

  .service-badges {
    display: flex;
    flex-direction: row;
    gap: 8px;
    flex-wrap: wrap;
  }

  .service-card-localization-top {
    display: flex;
    flex-direction: row;
    justify-content: space-between;
  }

  .service-card-localization-icon {
    position: relative;
    top: 2px;
    color: var(--dim-text-color);
  }

  .service-card-localization:hover {
    border: 1px dashed #10b981;
    transition-duration: var(--transition-duration);
  }
</style>
