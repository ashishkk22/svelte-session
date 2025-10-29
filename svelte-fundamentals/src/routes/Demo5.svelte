<script>
  //Before  $: total = numbers.reduce((t, n) => t + n, 0)

  //Svelte 5
  // Often, you will need to derive state from other state. For this, we have the $derived rune:

  let numbers = $state([1, 2, 3, 4]);
  let total = $derived(numbers.reduce((t, n) => t + n, 0));

  function addNumber() {
    numbers.push(numbers.length + 1);
  }
</script>

<p>{numbers.join(" + ")} = {total}</p>

<button onclick={addNumber}> Add a number </button>
