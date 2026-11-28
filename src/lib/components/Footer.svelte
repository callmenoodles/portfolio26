<script lang="ts">
  import { m } from '#lib/paraglide/messages.js';
  import { resolve } from '$app/paths';
  import { smoothScrollTo } from '#lib/helpers';

  let { details } = $props();
</script>

<footer class="container" id="footer">
  <div class="footer-inner">
    <a href={`mailto:${details.email}`} class="btn-footer-cta">{m.cta()}</a>
    <div class="nav-links">
      <button onclick={() => smoothScrollTo('#biography')}>{m.biography()}</button>
      <!-- <button onclick={() => smoothScrollTo('#services')}>{m.services()}</button> -->
      <a href={resolve('blog')}>{m.blog()}</a>
      <button onclick={() => smoothScrollTo('#projects')}>{m.projects()}</button>
    </div>
    <ul class="footer-notes">
      <!-- <li>{details.company}</li> -->
      <li><span>{m.coc()}:</span> {details.coc}</li>
      <li><span>{m.vat()}:</span> {details.vat}</li>
      <li><span>{m.email()}:</span> {details.email}</li>
    </ul>
  </div>
</footer>

<style>
  .container {
    width: 100%;
  }

  .footer-inner {
    position: relative;
    display: flex;
    flex-direction: column;
    align-items: center;
    overflow: hidden;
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
    margin: 3.6rem 0;
    text-align: center;

    @media (max-width: 768px) {
      display: grid;
      gap: 0.5rem;
    }
  }

  .footer-inner::before {
    content: '';
    position: absolute;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
    width: 50rem;
    height: 10rem;
    background: radial-gradient(circle at center, rgba(150, 150, 150, 0.1), transparent 70%);
    z-index: -1;
  }

  .footer-notes {
    padding: 0;
    margin-top: 0;
    text-align: center;

    @media (max-width: 768px) {
      display: grid;
      gap: 0.1rem;
    }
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
