<script lang="ts">
  import { onMount, onDestroy } from "svelte";

  let count = $state(0);

  $effect(() => {
    console.log("Count changed:", count);
  });

  function increment() {
    count += 1;
  }

  onMount(() => {
    console.log("Component mounted");
  });

  onDestroy(() => {
    console.log("Component is being destroyed");
  });
</script>

<h2>Counter with Lifecycle</h2>

<p>Count: {count}</p>
<button onclick={increment}>Increment</button>
