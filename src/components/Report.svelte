<script lang="ts">
	import type { Snippet } from "svelte";
	import scanBackground from "../assets/scan_bg.jpg";
	import Section from "./Section.svelte";

	let { children, title }: { children: Snippet; title: string } = $props();
</script>

<Section {title}>
	<div class="report" style:background-image="url('{scanBackground}')">
		<div class="content">
			{@render children()}
		</div>
	</div>
</Section>

<style>
	@import url("https://fonts.googleapis.com/css2?family=Special+Elite&display=swap");

	.content {
		rotate: 1deg;
		overflow: auto;
	}

	.report {
		background: white;
		height: 100%;
		padding: 8rem;
		background-size: contain;
		background-repeat: repeat-y;
		background-position: 0% 0%;
		margin: 3rem;

		&,
		:global(*) {
			font-family: "Special Elite";
			font-size: 100%;
			letter-spacing: 0.12em;
			line-height: 1.5em;
		}

		:global(p) {
			text-indent: 4rem;
			margin-bottom: 0.5rem;
		}
	}
</style>
