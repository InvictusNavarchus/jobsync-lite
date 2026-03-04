<script lang="ts">
  import JobCard from './JobCard.svelte';
  export let jobs: Array<{ id: string; title: string; company: string; status: string; url?: string }> = [];
</script>

<div class="job-list">
  {#each jobs as job (job.id)}
    <JobCard {job} />
  {:else}
    <p>No jobs found.</p>
  {/each}
</div>

<style>
  .job-list {
    display: flex;
    flex-direction: column;
    gap: 1rem;
  }
</style>
