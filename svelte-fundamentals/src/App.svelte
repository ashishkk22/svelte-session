<script lang="ts">
  import Sidebar from "./components/Sidebar.svelte";
  import Router from "svelte-spa-router";
  import Demo1 from "./routes/Demo1.svelte";
  import Demo2 from "./routes/Demo2.svelte";
  import Demo3 from "./routes/Demo3.svelte";
  import Demo4 from "./routes/Demo4.svelte";
  import Demo5 from "./routes/Demo5.svelte";
  import Demo6 from "./routes/Demo6.svelte";
  import Demo7 from "./routes/Demo7.svelte";
  import Demo8 from "./routes/Demo8.svelte";
  import Demo9 from "./routes/Demo9.svelte";
  import Demo10 from "./routes/Demo10.svelte";
  import Demo11 from "./routes/Demo11.svelte";
  import Demo12 from "./routes/Demo12.svelte";

  const routes = {
    "/demo1": Demo1,
    "/demo2": Demo2,
    "/demo3": Demo3,
    "/demo4": Demo4,
    "/demo5": Demo5,
    "/demo6": Demo6,
    "/demo7": Demo7,
    "/demo8": Demo8,
    "/demo9": Demo9,
    "/demo10": Demo10,
    "/demo11": Demo11,
    "/demo12": Demo12,
    "*": Demo1,
  };
</script>

<main>
  <Sidebar />
  <div class="content">
    <Router {routes} useHash={false} />
  </div>
</main>

<style>
  main {
    display: flex;
    height: 100vh;
    font-family: sans-serif;
  }

  .content {
    flex: 1;
    padding: 1rem;
    overflow-y: auto;
  }
</style>
