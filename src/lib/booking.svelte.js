// Shared state for the booking modal, opened by every "Book" button.
// `service` optionally preselects a service (an id from SERVICES);
// `where` is 'studio' or 'outcall'.

export const booking = $state({ open: false, service: '', where: 'studio' });

export function openBooking(service = '', where = 'studio') {
	booking.service = typeof service === 'string' ? service : '';
	booking.where = where === 'outcall' ? 'outcall' : 'studio';
	booking.open = true;
}

export function closeBooking() {
	booking.open = false;
}
