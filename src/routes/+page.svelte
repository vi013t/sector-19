<script>
	import { reports } from "$lib";
	import BackgroundAmbience from "../components/BackgroundAmbience.svelte";
	import Grain from "../components/Grain.svelte";
	import Report from "../components/Report.svelte";
	import Section from "../components/Section.svelte";
</script>

<main>
	<div>
		<Section title="Report Information" style="height: 20rem;">
			<p></p>
		</Section>
		<Section title="Reports" style="flex-grow: 1;">
			<button>CR-23387-T2S19</button>
		</Section>
	</div>
	<Report report={reports[0]} />
	<Grain />
</main>

<BackgroundAmbience />

<style>
	main {
		width: 65%;
		height: 100%;
		padding: 8rem;
		display: grid;
		background-color: #aea689;
		grid-template-columns: 1fr 2fr;
		grid-template-rows: 100%;
		gap: 2rem;
		filter: blur(0.5px);
		position: relative;
	}

	div {
		display: flex;
		flex-direction: column;
		gap: 2rem;
	}

	button {
		padding: 1rem;
	}
</style>
