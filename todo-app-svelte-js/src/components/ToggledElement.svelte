<script lang="ts">
  import { createEventDispatcher } from 'svelte';
  import InputField from './InputField.svelte';
  import Button from './Button.svelte';

  export let newTask: (value: string) => void;

  let inputActive = false;

  // Toggle between button and input
  function toggleInput() {
    inputActive = !inputActive;
  }
</script>

{#if inputActive}
  <InputField {newTask} optionHandler={toggleInput} />
{:else}
  <Button optionHandler={toggleInput} />
{/if}
