<script lang="ts">
  import TodoContainer from './components/TodoContainer.svelte';
  import { Toaster } from 'svelte-french-toast';
</script>

<main >
  <TodoContainer />
  <Toaster position="top-center"  />
</main>
