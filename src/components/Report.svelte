<script lang="ts">
	import type { ReportDocument } from "$lib";
	import scanBackground from "../assets/scan_bg.jpg";
	import Section from "./Section.svelte";

	let { report }: { report: ReportDocument } = $props();
</script>

<Section title="REPORT T2S19: {report.title}">
	<div class="document">
		{#each report.pages as page}
			<div class="page" style:background-image="url('{scanBackground}')">
				<div class="content" style:rotate="{Math.random() * 2 - 1}deg">{@html page}</div>
			</div>
		{/each}
	</div>
</Section>

<style>
	@import url("https://fonts.googleapis.com/css2?family=Special+Elite&display=swap");

	.document {
		display: flex;
		padding: 2rem;
		flex-direction: column;
		gap: 3em;
		overflow: auto;
		height: 100%;
	}

	.content {
		width: 100%;
		height: fit-content;

		:global(br) {
			height: 0px;
		}
	}

	.page {
		height: fit-content;
		width: 100%;
		padding: 15%;
		background-size: contain;
		background-repeat: repeat-y;
		background-position: 0% 0%;
		font-family: "Special Elite";
		font-size: 90%;
		letter-spacing: 0.05em;
		line-height: 1.5em;
	}
</style>
