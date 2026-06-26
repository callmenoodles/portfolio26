<script lang="ts">
  import SectionTitle from './SectionTitle.svelte';
  import logo from '$lib/assets/logo.png';
  import { m } from '$lib/paraglide/messages';
</script>

<section class="container" id="biography">
  <div class="biography-inner">
    <SectionTitle title={m.biography()} />
    <div class="bio-cards">
      <div class="bio-card bio-card-description" style="grid-area: a;">
        <img class="logo" src={logo} alt="Noodles Services Logo" />
        <h3 class="bio-card-title">{m.about_me()}</h3>
        <p class="bio-card-text">
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Suscipit, commodi ipsum? Illum,
          tenetur facilis atque ex accusamus eaque accusantium illo eius eveniet deleniti quo quae
          modi doloremque reprehenderit harum delectus?
          <br /><br />
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Suscipit, commodi ipsum? Illum, tenetur
          facilis atque ex accusamus eaque accusantium illo eius eveniet deleniti quo quae modi doloremque
          reprehenderit harum delectus?
        </p>
      </div>
      <div class="bio-card bio-card-blog" style="grid-area: b;">
        <h3 class="bio-card-title">{m.blog()}</h3>
        <p class="bio-card-text">This is a blog title</p>
      </div>
      <div class="bio-card bio-card-education" style="grid-area: e;">
        <h3 class="bio-card-title">{m.education()}</h3>
        <p class="bio-card-text">This is my education</p>
      </div>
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

  .biography-inner {
    position: relative;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 1.5rem;
  }

  .biography-inner::before {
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

  .bio-cards {
    background-color: rgba(0, 0, 0, 0.2);
    display: grid;
    gap: 1rem;
    grid-template-areas:
      'a b'
      'a e';
    grid-template-columns: 36rem 18rem;
    grid-template-rows: 1fr 2fr;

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

  .bio-card {
    border: 1px solid #101010;
    border-radius: 8px;
    padding: 1.5rem;
  }

  .logo {
    max-width: 2.5rem;
    margin-bottom: 1em;
  }

  .bio-card-title {
    margin: 0;
    font-size: 1.3em;
  }

  .bio-card-text {
    color: var(--dim-text-color);
    font-size: 1.1em;
  }
</style>
