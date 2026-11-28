<script lang="ts">
  import SectionTitle from './SectionTitle.svelte';
  import { m } from '#lib/paraglide/messages.js';
</script>

<section class="container" id="services">
  <div class="services-inner">
    <SectionTitle title={m.services()} />
    <div class="services-cards">
      <div class="services-card">
        <h3 class="services-card-title">Localization</h3>
        <p class="services-card-text">
          I've spent over half my life building and designing games and software, the last 5 years
          of it professionally. This experience gave me a range of skills across game, mobile app,
          and web development, all with maintainable and scalable code in mind. What I love about
          software is that it solves real world problems. Not just my own, but yours too.
        </p>
      </div>
      <div class="services-card">
        <h3 class="services-card-title">Software</h3>
        <p class="services-card-text">
          I have 5+ years of experience developing web applications both as a hobby and
          professionaly.
        </p>
      </div>
      <div class="services-card">
        <h3 class="services-card-title">Consultancy</h3>
        <p class="services-card-text">
          I have worked with several clients in various industries to help them resolve software
          related issues.
        </p>
      </div>
    </div>
  </div>
</section>

<style>
  .container {
    display: flex;
    justify-content: center;
    padding-bottom: var(--section-gap);
    width: 90%;
  }

  .services-inner {
    position: relative;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 2.5rem;
  }

  .services-inner::before {
    content: '';
    position: absolute;
    top: 60%;
    left: 50%;
    transform: translate(-50%, -50%);
    width: 60rem;
    height: 60rem;
    background: radial-gradient(circle at center, rgba(200, 200, 200, 0.11), transparent 70%);
    z-index: -1;
  }

  .services-cards {
    display: grid;
    grid-gap: 2rem;
    grid-template-columns: 1fr 1fr 1fr;

    @media (max-width: 1024px) {
      grid-template-columns: 1fr;
      grid-gap: 1.5rem;
    }
  }

  .services-card {
    border: 1px solid #202020;
    border-radius: 8px;
    padding: 1.5rem;
    min-width: 15rem;
    max-width: 15rem;
    min-height: 20rem;
    background-color: rgba(0, 0, 0, 0.2);

    @media (max-width: 1024px) {
      max-width: 576px;
      min-height: 3rem;
    }
  }

  .services-card:nth-child(2) {
    transform: scale(1.1);

    @media (max-width: 1024px) {
      transform: none;
    }
  }

  .services-card-title {
    margin: 0;
    font-size: 1.3em;
  }

  .services-card-text {
    color: var(--dim-text-color);
    font-size: 1.1em;
  }
</style>
