export const YT_CHANNEL = 'https://www.youtube.com/@KeyStageLearning';
export const YT_SUBSCRIBE = 'https://www.youtube.com/@KeyStageLearning?sub_confirmation=1';
// Turn on when memberships launch: shows Free/Members badges, the Join link, and locks members' videos.
// While off, videos with a YouTube id play from YouTube unless STREAM_ONLY is true (add ?preview=members to test the members player).
export const MEMBERSHIPS_LIVE = false;

// Turn on to serve every full lesson and quiz from Cloudflare Stream (with local /posters/ thumbnails)
// instead of YouTube embeds, even while MEMBERSHIPS_LIVE is off.
export const STREAM_ONLY = false;

// Grown-ups' contact address.
export const CONTACT_EMAIL = 'support@keystagelearning.org';
