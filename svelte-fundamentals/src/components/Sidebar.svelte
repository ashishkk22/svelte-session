<script lang="ts">
  import { link } from "svelte-spa-router";

  const demos = [
    { name: "Demo 1", path: "/demo1" },
    { name: "Demo 2", path: "/demo2" },
    { name: "Demo 3", path: "/demo3" },
    { name: "Demo 4", path: "/demo4" },
    { name: "Demo 5", path: "/demo5" },
    { name: "Demo 6", path: "/demo6" },
    { name: "Demo 7", path: "/demo7" },
    { name: "Demo 8", path: "/demo8" },
    { name: "Demo 9", path: "/demo9" },
    { name: "Demo 10", path: "/demo10" },
    { name: "Demo 11", path: "/demo11" },
    { name: "Demo 12", path: "/demo12" },
  ];
</script>

<aside>
  {#each demos as demo}
    <a use:link href={demo.path}>{demo.name}</a>
  {/each}
</aside>

<style>
  aside {
    width: 200px;
    background: #f0f0f0;
    padding: 1rem;
  }
  a {
    display: block;
    margin: 0.5rem 0;
    color: #333;
    text-decoration: none;
  }
  a:hover {
    text-decoration: underline;
  }
</style>
