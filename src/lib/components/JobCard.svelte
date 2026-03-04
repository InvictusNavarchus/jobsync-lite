<script lang="ts">
  export let job: { id: string; title: string; company: string; status: string; url?: string };
</script>

<div class="job-card">
  <h3>{job.title}</h3>
  <p class="company">{job.company}</p>
  <p class="status">Status: {job.status}</p>
  {#if job.url}
    <a href={job.url} target="_blank" rel="noopener noreferrer">View Job</a>
  {/if}
</div>

<style>
  .job-card {
    border: 1px solid #ccc;
    padding: 1rem;
    border-radius: 8px;
    margin-bottom: 1rem;
  }
  .company {
    font-weight: bold;
  }
  .status {
    color: #666;
  }
</style>
