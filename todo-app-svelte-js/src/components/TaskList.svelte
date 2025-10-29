<script lang="ts">
  import { localStorageStore } from '../lib/localStorageStore';
  import toast from 'svelte-french-toast';
  import TaskDisplay from './TaskDisplay.svelte';
  import ToggledElement from './ToggledElement.svelte';

  type ObjStructure = {
    date: string;
    completed: string[];
    pending: string[];
  };

  const initialObj: ObjStructure = {
    date: new Date().toLocaleDateString(),
    completed: [],
    pending: [],
  };

  const todoStore = localStorageStore<ObjStructure>('todo', initialObj);
  $: obj = $todoStore;

  function newTask(value: string) {
    $todoStore = { ...obj, pending: [...obj.pending, value] };
    toast.success('New task added successfully!');
  }

  function addToCompleted(value: string) {
    $todoStore = {
      ...obj,
      pending: obj.pending.filter((v) => v !== value),
      completed: [...obj.completed, value],
    };
    toast.success('Hurray, Task Completed!');
  }

  function deleteTheTask(value: string) {
    $todoStore = {
      ...obj,
      completed: obj.completed.filter((v) => v !== value),
    };
    toast.error('Task has been Deleted!');
  }
</script>

<div class="h-full overflow-auto">
  <TaskDisplay
    list={obj.completed}
    type="completed"
    actionOnTask={deleteTheTask}
  />

  <TaskDisplay
    list={obj.pending}
    type="pending"
    actionOnTask={addToCompleted}
  />

  {#if obj.pending.length === 0 && obj.completed.length === 0}
    <div class="flex flex-col items-center justify-center h-full">
      <div class="text-xl text-center">Nothing Left in the List!</div>
      <img src="/assets/hurray.jpg" alt="hurray" class="w-36 opacity-90" />
    </div>
  {/if}
</div>

<ToggledElement {newTask} />
