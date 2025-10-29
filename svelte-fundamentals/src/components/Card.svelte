<script lang="ts">
  export let title: string = "Default Title";
</script>

<div class="card">
  <h2>{title}</h2>
  <div class="content">
    <slot></slot>
    <!-- This is where parent content will go -->
  </div>
</div>

<style>
  .card {
    border: 1px solid #ccc;
    padding: 1rem;
    border-radius: 8px;
    margin-bottom: 1rem;
  }
  .content {
    margin-top: 0.5rem;
  }
</style>
