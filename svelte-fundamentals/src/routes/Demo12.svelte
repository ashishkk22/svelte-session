<script lang="ts">
  import Card from "../components/Card.svelte";
</script>

<p>Slot example</p>
<Card title="My First Card">
  <p>This content is passed into the card via a slot.</p>
</Card>

<Card title="Another Card">
  <ul>
    <li>Item 1</li>
    <li>Item 2</li>
  </ul>
</Card>
