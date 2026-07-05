<script lang="ts">
	import type { Snippet } from "svelte";
	import type { HTMLAttributes } from "svelte/elements";

	let { children, title, ...attributes }: { children: Snippet; title: string } & HTMLAttributes<HTMLElement> = $props();
</script>

<section {...attributes}>
	<div class="title">{title}</div>
	<div class="content">
		{@render children()}
	</div>
</section>

<style>
	section {
		background-color: #fcf3cc;
		display: flex;
		flex-direction: column;
		-webkit-font-smoothing: none;
		-moz-osx-font-smoothing: auto;
		overflow: hidden;
		height: 100%;
	}

	.content {
		border: 3px solid #807e6e;
		flex-grow: 1;
		overflow: auto;
	}

	.title {
		text-transform: uppercase;
		font-family: "Courier New";
		border-style: solid;
		border-width: 3px;
		border-top-color: #d6d7b6;
		border-left-color: #d6d7b6;
		background-color: #9a997b;
		border-bottom-color: #4d5347;
		border-right-color: #4d5347;
		padding: 0.5rem;
	}
</style>
