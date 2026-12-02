<script>
	import SitePage from '$lib/SitePage.svelte';
	import { SCHEMA } from '$lib/business.js';
	import { COPY } from '$lib/copy.js';

	const jsonLd = `<script type="application/ld+json">${JSON.stringify(SCHEMA)}<\/script>`;
</script>

<svelte:head>
	<title>{COPY.seo.title}</title>
	<meta name="description" content={COPY.seo.description} />
	<meta property="og:title" content={COPY.seo.title} />
	<meta property="og:description" content={COPY.seo.description} />
	<meta property="og:type" content="website" />
	{@html jsonLd}
</svelte:head>

<SitePage />
