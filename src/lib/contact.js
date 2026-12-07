// Contact email comes from the environment so it is never hard-coded in the source.
// Add this line to a `.env` file in the project root:   VITE_CONTACT_EMAIL=you@example.com
export const EMAIL = import.meta.env.VITE_CONTACT_EMAIL || 'akshitkachariya1508@gmail.com'
export const CONTACT_SCRIPT_URL =
  import.meta.env.VITE_CONTACT_SCRIPT_URL ||
  'https://script.google.com/macros/s/AKfycbyVQNrzfbvebuXPZpnRymlGzRVRmX63rCMSkgQD4_vbFSrSjNWJZ8064XRPhA0CDEvW/exec'

const isMobile = () =>
  typeof navigator !== 'undefined' &&
  /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent)

// Mobile -> mailto, desktop -> Gmail compose (same behaviour as before)
export const emailHref = () =>
  isMobile() ? `mailto:${EMAIL}` : `https://mail.google.com/mail/?view=cm&fs=1&to=${EMAIL}`

export const copyEmail = () => navigator.clipboard?.writeText(EMAIL)
