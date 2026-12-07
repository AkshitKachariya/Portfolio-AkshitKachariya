// Shared Tailwind v4 utility strings (no custom CSS needed)

export const serif = 'font-[family-name:Lora,Georgia,serif]'
export const heading = 'font-[family-name:Manrope,sans-serif]'
export const body = 'font-[family-name:DM_Sans,sans-serif]'
export const mono = 'font-[family-name:IBM_Plex_Mono,monospace]'

// Outlined (stroke only) big text
export const outline = (alpha = 0.4) =>
  `text-transparent [-webkit-text-stroke:1.5px_rgba(192,133,82,${alpha})]`

// Paper card with sheen on hover
export const card =
  'relative overflow-hidden rounded-2xl sm:rounded-3xl border border-[#C08552]/40 bg-[#F5E9DC] ' +
  'shadow-[0_4px_16px_-4px_rgba(75,46,43,0.08)] transition-[box-shadow,border-color] duration-500 ' +
  'hover:border-[#8C5A3C] hover:shadow-[0_28px_56px_-16px_rgba(94,49,34,0.28)] ' +
  'before:pointer-events-none before:absolute before:inset-0 before:z-[1] before:-translate-x-full ' +
  'before:bg-[linear-gradient(115deg,transparent_30%,rgba(255,248,240,0.55)_50%,transparent_70%)] ' +
  'before:transition-transform before:duration-[900ms] hover:before:translate-x-full'

export const btnPrimary =
  `${heading} group relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-full ` +
  'border border-[#5E3122] bg-[#8C5A3C] px-5 py-2.5 sm:px-7 sm:py-3.5 text-xs sm:text-base font-semibold text-[#FFF8F0] ' +
  'shadow-[0_4px_16px_rgba(140,90,60,0.28)] transition-[background-color,box-shadow,scale] duration-300 ' +
  'hover:bg-[#5E3122] hover:shadow-[0_12px_30px_rgba(94,49,34,0.4)] active:scale-95 cursor-pointer ' +
  'before:pointer-events-none before:absolute before:inset-0 before:-translate-x-full ' +
  'before:bg-[linear-gradient(110deg,transparent_25%,rgba(255,248,240,0.28)_50%,transparent_75%)] ' +
  'before:transition-transform before:duration-700 hover:before:translate-x-full'

export const btnSecondary =
  `${heading} group relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-full ` +
  'border border-[#C08552] bg-[#F5E9DC] px-5 py-2.5 sm:px-7 sm:py-3.5 text-xs sm:text-base font-semibold text-[#4B2E2B] ' +
  'transition-[background-color,border-color,box-shadow,scale] duration-300 ' +
  'hover:bg-[#DEC4AD] hover:border-[#8C5A3C] hover:shadow-[0_10px_24px_rgba(140,90,60,0.18)] active:scale-95 cursor-pointer'

export const chip =
  `${mono} rounded-lg border border-[#C08552]/70 bg-[#FFF8F0] px-2.5 py-1 sm:px-4 sm:py-1.5 text-[10px] sm:text-sm ` +
  'font-medium text-[#4B2E2B] transition-[background-color,color,translate] duration-300 ' +
  'hover:-translate-y-0.5 hover:bg-[#8C5A3C] hover:text-[#FFF8F0]'

export const sectionPad = 'relative mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8 lg:py-28'
