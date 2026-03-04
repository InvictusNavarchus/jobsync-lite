<script lang="ts">
  import type { PageData } from './$types';
  import JobList from '../../lib/components/JobList.svelte';

  export let data: PageData;
</script>

<h1>My Jobs</h1>

<div class="jobs-container">
  <JobList jobs={data.jobs} />
</div>

<style>
  .jobs-container {
    margin-top: 2rem;
  }
</style>
