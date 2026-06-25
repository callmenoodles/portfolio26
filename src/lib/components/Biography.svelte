<script lang="ts">
  import SectionTitle from './SectionTitle.svelte';
  import logo from '$lib/assets/logo.png';
  import { m } from '$lib/paraglide/messages';
</script>

<section class="container" id="biography">
  <div class="biography-inner">
    <SectionTitle title={m.biography()} />
    <div class="bio-cards">
      <div class="bio-card bio-card-description">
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
      <div class="bio-cards-right">
        <div class="bio-card bio-card-blog">
          <h3 class="bio-card-title">{m.blog()}</h3>
          <p class="bio-card-text">This is a blog title</p>
        </div>
        <div class="bio-card bio-card-education">
          <h3 class="bio-card-title">{m.education()}</h3>
          <p class="bio-card-text">This is my education</p>
        </div>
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

  .biography-inner {
    position: relative;
    display: flex;
    flex-direction: column;
    justify-content: center;
    width: 80%;
    gap: 1.5rem;
    max-width: 896px;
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
    display: flex;
    flex-direction: row;
    gap: 1rem;
    background-color: rgba(0, 0, 0, 0.2);
  }

  .bio-card {
    border: 1px solid #101010;
    border-radius: 8px;
    padding: 1.5rem;
  }

  .bio-card-description {
    flex: 3;
  }

  .bio-cards-right {
    flex: 2;
    display: flex;
    flex-direction: column;
    gap: 1rem;
  }

  .bio-card-blog {
    flex: 3;
  }

  .bio-card-education {
    flex: 2;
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
