// Svelte actions used across components.

/**
 * Reveal-on-scroll: fades/translates an element into view once.
 * Falls back to visible immediately if IntersectionObserver is unavailable.
 * @param {HTMLElement} node
 */
export function reveal(node) {
	node.classList.add('reveal');
	if (typeof IntersectionObserver === 'undefined') {
		node.classList.add('in');
		return;
	}
	const io = new IntersectionObserver(
		(entries) => {
			for (const entry of entries) {
				if (entry.isIntersecting) {
					node.classList.add('in');
					io.unobserve(node);
				}
			}
		},
		{ threshold: 0.12, rootMargin: '0px 0px -8% 0px' }
	);
	io.observe(node);
	return {
		destroy() {
			io.disconnect();
		}
	};
}

/**
 * Lazily loads + plays a muted background clip only while it's on (or near)
 * screen, and pauses it off-screen. Keeps heavy social videos from downloading
 * on first paint and stealing bandwidth from the hero. Pair with `preload="none"`
 * and NO `autoplay` attribute on the <video>.
 * @param {HTMLVideoElement} node
 */
export function lazyVideo(node) {
	node.muted = true; // required for programmatic play() without a user gesture
	node.preload = 'none';
	const play = () => {
		const p = node.play();
		if (p && typeof p.catch === 'function') p.catch(() => {});
	};
	if (typeof IntersectionObserver === 'undefined') {
		play();
		return;
	}
	const io = new IntersectionObserver(
		(entries) => {
			for (const entry of entries) {
				if (entry.isIntersecting) play();
				else node.pause();
			}
		},
		{ rootMargin: '200px 0px' }
	);
	io.observe(node);
	return {
		destroy() {
			io.disconnect();
		}
	};
}

/**
 * Adds `.scrolled` to the node once the window scrolls past `offset`px.
 * @param {HTMLElement} node
 * @param {number} offset
 */
export function scrolled(node, offset = 40) {
	const update = () => node.classList.toggle('scrolled', window.scrollY > offset);
	update();
	window.addEventListener('scroll', update, { passive: true });
	return {
		destroy() {
			window.removeEventListener('scroll', update);
		}
	};
}

/**
 * Keeps a text field in shape as the guest types, pastes or autofills: every
 * edit goes through `format` (raw value → clean value), so characters it
 * drops never show, and the caret stays where it was. Deleting a character
 * `format` adds back (the "-" in a phone number) deletes the one beyond it.
 * Listens in the capture phase so `bind:value` receives the clean value.
 * `format` must be prefix-stable: format(a + b) starts with format(a).
 * Use on text/tel inputs; type="email" has no caret API.
 * @param {HTMLInputElement} node
 * @param {(value: string) => string} format
 */
export function mask(node, format) {
	let before = node.value;
	let collapsed = true;
	const remember = () => {
		before = node.value;
		collapsed = node.selectionStart === node.selectionEnd;
	};
	/** @param {InputEvent} e */
	const apply = (e) => {
		if (e.isComposing) return; // let an IME finish; compositionend re-runs this
		let raw = node.value;
		let caret = node.selectionStart ?? raw.length;
		const back = e.inputType === 'deleteContentBackward';
		if (collapsed && (back || e.inputType === 'deleteContentForward') && format(raw) === before) {
			const at = back ? caret - 1 : caret;
			if (at >= 0 && at < raw.length) {
				raw = raw.slice(0, at) + raw.slice(at + 1);
				caret = back ? at : caret;
			}
		}
		const next = format(raw);
		if (next !== node.value) {
			node.value = next;
			const pos = format(raw.slice(0, caret)).length;
			node.setSelectionRange?.(pos, pos);
		}
	};
	const settle = () => node.dispatchEvent(new Event('input', { bubbles: true }));
	node.addEventListener('beforeinput', remember);
	node.addEventListener('input', apply, true);
	node.addEventListener('compositionend', settle);
	return {
		/** @param {(value: string) => string} f */
		update(f) {
			format = f;
		},
		destroy() {
			node.removeEventListener('beforeinput', remember);
			node.removeEventListener('input', apply, true);
			node.removeEventListener('compositionend', settle);
		}
	};
}
