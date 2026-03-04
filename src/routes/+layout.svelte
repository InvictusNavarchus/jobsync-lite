<script lang="ts">
  import { page } from '$app/stores';
</script>

<div class="app">
  <header>
    <nav>
      <a href="/">Dashboard</a>
      <a href="/jobs">Jobs</a>
      <a href="/resumes">Resumes</a>
      {#if $page.data.session}
        <button on:click={() => fetch('/auth/signout', { method: 'POST' })}>Sign Out</button>
      {:else}
        <a href="/auth/signin">Sign In</a>
      {/if}
    </nav>
  </header>

  <main>
    <slot />
  </main>
</div>

<style>
  .app {
    display: flex;
    flex-direction: column;
    min-height: 100vh;
  }
  main {
    flex: 1;
    padding: 2rem;
  }
</style>
