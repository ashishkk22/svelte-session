<script lang="ts">
  import { onMount, onDestroy } from 'svelte';
  import toast from 'svelte-french-toast';

  export let optionHandler: () => void;
  export let newTask: (value: string) => void;

  let value = '';

  function formSubmitHandler(event: Event) {
    event.preventDefault();

    const trimmedVal = value.trim();
    if (!trimmedVal) {
      toast.error("Task can't be empty !");
      return;
    }

    newTask(trimmedVal);
    value = '';
  }

  function keyPressHandler(e: KeyboardEvent) {
    if (e.key === 'Escape') {
      optionHandler();
    }
  }

  onMount(() => {
    document.addEventListener('keydown', keyPressHandler);
  });

  onDestroy(() => {
    document.removeEventListener('keydown', keyPressHandler);
  });
</script>

<form on:submit|preventDefault={formSubmitHandler}>
  <input
    class="w-full my-4 text-textLight bg-white focus:outline-0"
    placeholder="Enter the Task !"
    bind:value
    autofocus
  />
</form>
