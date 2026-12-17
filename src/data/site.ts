// Google Calendar booking page on anthony@humiq.com.au: 20-minute Meet calls, Mon to Fri, Brisbane time.
export const BOOKING_URL = 'https://calendar.google.com/calendar/appointments/schedules/AcZssZ2ImSitvu199l_NgH5vMBI6gE0v8dCKf0C4BRapu5lmVjxjzNpKpKjjj_9FsIsvZiSH9-kr9d1_';
// Same page in Google's embeddable view, shown inline in the #book section.
export const BOOKING_EMBED_URL = `${BOOKING_URL}?gv=true`;
// Every "book" button scrolls to the inline calendar instead of sending people off-site.
export const BOOK_HREF = '#book';
export const PHONE = { href: 'tel:+61407965960', label: '0407 965 960' };
export const EMAIL = 'anthony@humiq.com.au';
// Enquiry form. If WEB3FORMS_ACCESS_KEY is set, submissions go through Web3Forms (key from web3forms.com, emailed to
// anthony@humiq.com.au; it is safe to publish). Left empty, the form falls back to FormSubmit.
export const WEB3FORMS_ACCESS_KEY = '1d3f8974-6732-452f-a0d7-4c8ebb3a07bb';
export const ENQUIRY_ENDPOINT = WEB3FORMS_ACCESS_KEY
  ? 'https://api.web3forms.com/submit'
  : 'https://formsubmit.co/ajax/anthony@humiq.com.au';
