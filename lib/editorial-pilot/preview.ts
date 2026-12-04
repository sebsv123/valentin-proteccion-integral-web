import 'server-only';
/** Same safe local-only preview policy previously used by Blueprint editorial. */
export const pilotPreviewEnabled = () =>
  process.env.VPI_EDITORIAL_PILOT_PREVIEW === '1' &&
  !process.env.VERCEL &&
  !process.env.VERCEL_ENV;

// Release and local preview are independent; the latter cannot publish on Vercel.
