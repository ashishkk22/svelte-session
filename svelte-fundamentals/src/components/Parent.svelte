<script>
  import Child from "./Child.svelte";
  let count = 0;
</script>

Binding example

<br />

<Child bind:count />
<p>Count in parent: {count}</p>
