<script lang="ts">
	import globalCss from "../global.css?url";

	let { children } = $props();
</script>

<svelte:head>
	<link rel="stylesheet" href={globalCss} />
	<title>SECTOR 19</title>
</svelte:head>

{@render children()}
