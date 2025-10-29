<script lang="ts">
  export let list: string[] = [];
  export let type: "pending" | "completed";
  export let actionOnTask: (value: string) => void;

  function btnClickHandler(value: string) {
    actionOnTask(value);
  }
</script>

<ul>
  {#each list as value, idx (value + idx)}
    <li class="flex items-center justify-between mt-8">
      <div
        class={`wrap-break-word text-justify flex-1 mx-2 max-w-[80%] text-lg ${type === 'completed' ? 'text-textComplete' : ''}`}
      >
        {value}
      </div>
      <button class="w-9" on:click={() => btnClickHandler(value)}>
        <img src={`/assets/task-${type}.png`} alt={type} />
      </button>
    </li>
  {/each}
</ul>
