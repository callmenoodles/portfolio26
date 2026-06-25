<script lang="ts">
  import SectionTitle from './SectionTitle.svelte';
  import { m } from '$lib/paraglide/messages';
</script>

<section class="container" id="services">
  <div class="services-inner">
    <SectionTitle title={m.services()} />
    <div class="services-cards">
      <div class="services-card">
        <h3 class="services-card-title">Localization</h3>
        <p class="services-card-text">
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Suscipit, commodi ipsum? Illum,
          tenetur facilis atque ex accusamus eaque accusantium illo eius eveniet deleniti quo quae
          modi doloremque reprehenderit harum delectus?
        </p>
      </div>
      <div class="services-card">
        <h3 class="services-card-title">Software</h3>
        <p class="services-card-text">
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Suscipit, commodi ipsum? Illum,
          tenetur facilis atque ex accusamus eaque accusantium illo eius eveniet deleniti quo quae
          modi doloremque reprehenderit harum delectus?
        </p>
      </div>
      <div class="services-card">
        <h3 class="services-card-title">Consultancy</h3>
        <p class="services-card-text">
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Suscipit, commodi ipsum? Illum,
          tenetur facilis atque ex accusamus eaque accusantium illo eius eveniet deleniti quo quae
          modi doloremque reprehenderit harum delectus?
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
  }

  .services-inner {
    position: relative;
    display: flex;
    flex-direction: column;
    justify-content: center;
    width: 80%;
    gap: 2.5rem;
    max-width: 896px;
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
    display: flex;
    flex-direction: row;
    gap: 2rem;
  }

  .services-card {
    border: 1px solid #202020;
    border-radius: 8px;
    padding: 1.5rem;
    height: 20rem;
    background-color: rgba(0, 0, 0, 0.2);
  }

  .services-card:nth-child(2) {
    transform: scale(1.1);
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
