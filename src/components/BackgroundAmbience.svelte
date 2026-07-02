<script lang="ts">
	import { onMount } from "svelte";
	import ambientBackground1 from "../assets/sounds/ambient/ambient_background_1.mp3";
	import ambientBackground2 from "../assets/sounds/ambient/ambient_background_2.mp3";
	import ambientEffect1 from "../assets/sounds/ambient/ambient_effect_1.mp3";
	import ambientEffect2 from "../assets/sounds/ambient/ambient_effect_2.mp3";
	import ambientEffect3 from "../assets/sounds/ambient/ambient_effect_3.mp3";

	let element: HTMLAudioElement;
	let backgrounds = [ambientBackground1, ambientBackground2];

	let effect: HTMLAudioElement;
	let effects = [ambientEffect1, ambientEffect2, ambientEffect3];

	function randomBackground() {
		return backgrounds[Math.floor(Math.random() * backgrounds.length)];
	}

	function randomEffect() {
		return effects[Math.floor(Math.random() * effects.length)];
	}

	function onBackgroundEnd() {
		element.src = randomBackground();
		element.play();
	}

	function playRandomEffect() {
		effect.src = randomEffect();
		effect.play();
	}

	function queueRandomEffect() {
		setTimeout(playRandomEffect, 10_000 + Math.random() * 45_000);
	}

	function onEffectEnd() {
		queueRandomEffect();
	}

	onMount(() => {
		element.src = randomBackground();
		element.volume = 0.04;
		element.play();

		effect.volume = 0.03;
		queueRandomEffect();
	});
</script>

<audio bind:this={element} onended={onBackgroundEnd}> </audio>
<audio bind:this={effect} onended={onEffectEnd}> </audio>
