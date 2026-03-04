<script lang="ts">
  import type { PageData } from './$types';

  export let data: PageData;
</script>

<h1>My Resumes</h1>

<div class="resumes-container">
  {#if data.resumes.length === 0}
    <p>No resumes found. Create a profile to get started.</p>
  {:else}
    <ul>
      {#each data.resumes as resume}
        <li>
          <a href="/resumes/{resume.id}">{resume.name}</a>
          <span class="date">({new Date(resume.createdAt).toLocaleDateString()})</span>
        </li>
      {/each}
    </ul>
  {/if}
</div>

<style>
  .resumes-container {
    margin-top: 2rem;
  }
  .date {
    color: #666;
    font-size: 0.9em;
  }
</style>
