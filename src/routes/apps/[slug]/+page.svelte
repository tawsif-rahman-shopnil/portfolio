<script lang="ts">
	import AppPost from '$lib/components/apps/AppPost.svelte';

	let { data } = $props();
</script>

{#key data.post.path}
	<AppPost post={data.post} />
{/key}
