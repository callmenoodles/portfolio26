<script lang="ts">
  import { animateScroll } from 'svelte-scrollto-element';
  import { m } from '$lib/paraglide/messages';

  let { details } = $props();
</script>

<footer class="container" id="footer">
  <div class="footer-inner">
    <a href={`mailto:${details.email}`} class="btn-footer-cta">Get in touch</a>
    <div class="nav-links">
      <a on:click={() => animateScroll.scrollTo({ element: '#biography' })}>{m.biography()}</a>
      <a on:click={() => animateScroll.scrollTo({ element: '#services' })}>{m.services()}</a>
      <a on:click={() => animateScroll.scrollTo({ element: '#projects' })}>{m.projects()}</a>
      <a href="#">{m.blog()}</a>
    </div>
    <ul class="footer-notes">
      <li>{details.company}</li>
      <li><span>{m.coc()}:</span> {details.coc}</li>
      <li><span>{m.vat()}:</span> {details.vat}</li>
      <li><span>{m.email()}:</span> {details.email}</li>
    </ul>
  </div>
</footer>

<style>
  .footer-inner {
    display: flex;
    flex-direction: column;
    align-items: center;
  }

  .btn-footer-cta {
    padding: 10px 20px;
    border: 1px solid var(--primary-color);
    border-radius: 8px;
    background-color: transparent;
    color: var(--primary-color);
    font-size: 1.25em;
    letter-spacing: 3px;
    cursor: pointer;
    transition-duration: 200ms;
    font-weight: normal;
    text-decoration: none;
    text-transform: uppercase;
  }

  .btn-footer-cta:hover {
    padding: 10px 24px;
    background-color: transparent;
    color: var(--text-color);
    border: 1px solid var(--text-color);
    transition-duration: 200ms;
  }

  .nav-links {
    margin: 3rem 0;
  }

  .footer-notes {
    padding: 0;
    margin-top: 0;
  }

  .footer-notes > li {
    display: inline-block;
    font-size: 1.1em;
    margin: 0 0.5rem 0.2rem 0.5rem;
  }

  .footer-notes > li > span {
    color: var(--dim-text-color);
    text-transform: uppercase;
  }
</style>
