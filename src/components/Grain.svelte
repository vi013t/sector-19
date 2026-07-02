<script lang="ts">
	let { scale = 1, opacity = "40%" }: { scale?: number; opacity?: string } = $props();
</script>

<svg xmlns="http://www.w3.org/2000/svg" style:opacity>
	<filter id="noiseFilter" filterUnits="userSpaceOnUse" x="0" y="0" width="100%" height="100%">
		<feTurbulence type="fractalNoise" baseFrequency={0.6 * scale} numOctaves="3" stitchTiles="stitch" />
	</filter>

	<rect width="100%" height="100%" filter="url(#noiseFilter)" />
</svg>

<svg>
	<filter id="warp">
		<feTurbulence type="fractalNoise" baseFrequency="0.01" numOctaves="5" result="waves"></feTurbulence>
		<feColorMatrix in="waves" type="hueRotate">
			<animate attributeName="values" values="0;360" dur="2s" repeatCount="indefinite"></animate>
		</feColorMatrix>
		<feDisplacementMap xChannelSelector="R" yChannelSelector="G" scale="2" in="SourceGraphic"></feDisplacementMap>
	</filter>
</svg>

<div></div>

<style>
	svg {
		position: absolute;
		top: 0px;
		left: 0px;
		pointer-events: none;
		width: 100%;
		height: 100%;
	}

	div {
		pointer-events: none;
		position: fixed;
		top: 0px;
		left: 0px;
		width: 100%;
		height: 100%;
		background-color: rgba(0, 0, 0, 20%);
	}
</style>
