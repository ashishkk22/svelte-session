<script lang="ts">
  import { fetchTodos, type Todo } from "../utils";

  // reactive state holding the promise of Todo[]
  let todosPromise = $state<Promise<Todo[]> | null>(null);

  // async function to fetch todos
  async function refreshTodos(): Promise<void> {
    todosPromise = fetchTodos(); // assign the promise directly
  }
</script>

<!-- Dom Event -->
<button onclick={refreshTodos}>Fetch Todos</button>

{#if !todosPromise}
  <p>Click the button to load todos.</p>
{:else}
  {#await todosPromise}
    <p>Loading todos...</p>
  {:then todos}
    <ul>
      {#each todos as todo (todo.id)}
        <li>
          <input type="checkbox" bind:checked={todo.completed} />
          {todo.title}
        </li>
      {/each}
    </ul>
  {:catch error}
    <p style="color:red;">
      Error: {error instanceof Error ? error.message : String(error)}
    </p>
  {/await}
{/if}
