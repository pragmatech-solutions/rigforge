export const STORE_NAME = 'RigForge';
export const STORE_TAGLINE = 'Custom PCs, parts and gaming gear';
export const STORE_HOURS = 'Every day, 11 AM to 8 PM';
export const STORE_LOCATION = 'Islamabad, Pakistan';

/** Digits only, with country code. Set per environment, never committed. */
export const WHATSAPP_NUMBER = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? '';

export const FREE_DELIVERY_THRESHOLD = 100000;
export const DELIVERY_CHARGE = 1500;

export const SITE_URL =
	process.env.NEXT_PUBLIC_SITE_URL || 'https://rigforge-iota.vercel.app';

/** Off for the demo. Pages hidden on purpose stay hidden either way. */
export const IS_SEARCH_INDEXING_ALLOWED =
	process.env.ALLOW_SEARCH_INDEXING === 'true';

/** Turns WebMCP on for ordinary Chrome visitors during Chrome's trial. */
export const WEBMCP_ORIGIN_TRIAL_TOKEN = process.env.WEBMCP_ORIGIN_TRIAL_TOKEN;
