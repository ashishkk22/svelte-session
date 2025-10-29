<script lang="ts">
  export let optionHandler: () => void;
</script>

<button
  class="absolute bottom-[calc(11vh-30px)] left-[calc(50vw-38px)] rounded-full bg-lightGreen p-7 opacity-95"
  on:click={optionHandler}
>
  <img src="/assets/plus.png" alt="plus" class="opacity-40 w-6" />
</button>
