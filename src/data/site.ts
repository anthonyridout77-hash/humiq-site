// Google Calendar booking page on anthony@humiq.com.au: 20-minute Meet calls, Mon to Fri, Brisbane time.
export const BOOKING_URL = 'https://calendar.google.com/calendar/appointments/schedules/AcZssZ2ImSitvu199l_NgH5vMBI6gE0v8dCKf0C4BRapu5lmVjxjzNpKpKjjj_9FsIsvZiSH9-kr9d1_';
// Same page in Google's embeddable view, shown inline in the #book section.
export const BOOKING_EMBED_URL = `${BOOKING_URL}?gv=true`;
// Every "book" button scrolls to the inline calendar instead of sending people off-site.
export const BOOK_HREF = '#book';
export const PHONE = { href: 'tel:+61407965960', label: '0407 965 960' };
export const EMAIL = 'anthony@humiq.com.au';
// Enquiry form: FormSubmit emails each submission to this address (no account; the first submission sends a one-off activation email).
export const ENQUIRY_ENDPOINT = 'https://formsubmit.co/ajax/anthony@humiq.com.au';
