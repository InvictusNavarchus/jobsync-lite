<script lang="ts">
  import type { PageData } from './$types';

  export let data: PageData;
</script>

<h1>Dashboard</h1>

{#if data.session}
  <p>Welcome back, {data.session.user?.email}!</p>
  <p>Your job search is looking great.</p>
{:else}
  <p>Please sign in to view your dashboard.</p>
{/if}
