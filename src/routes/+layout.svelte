<script>
	import '../app.css';
	import BookingModal from '$lib/BookingModal.svelte';

	let { children } = $props();
</script>

{@render children()}

<BookingModal />
