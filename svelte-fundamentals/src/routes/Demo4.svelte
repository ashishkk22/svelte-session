<script>
  //svelte 3/4 let numbers = [1,2,3,4]

  //svelte 5
  let numbers = $state([1, 2, 3, 4]);

  function addNumber() {
    numbers.push(numbers.length + 1);
  }
</script>

<p>{numbers.join(" + ")} = ...</p>

<button onclick={addNumber}> Add a number </button>
