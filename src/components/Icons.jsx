export const Icon = ({ children, size = 20, stroke = 1.4, className = '', ...rest }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={stroke}
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
    focusable="false"
    className={className}
    {...rest}
  >
    {children}
  </svg>
)

export const ArrowRight = (p) => (
  <Icon {...p}>
    <path d="M4 12h15" />
    <path d="m13 6 6 6-6 6" />
  </Icon>
)

export const ArrowUpRight = (p) => (
  <Icon {...p}>
    <path d="M7 17 17 7" />
    <path d="M8 7h9v9" />
  </Icon>
)

export const ArrowDown = (p) => (
  <Icon {...p}>
    <path d="M12 4v15" />
    <path d="m6 13 6 6 6-6" />
  </Icon>
)

export const Bag = (p) => (
  <Icon {...p}>
    <path d="M6 8h12l-1 12H7L6 8Z" />
    <path d="M9 8V6.5a3 3 0 0 1 6 0V8" />
  </Icon>
)

export const Heart = ({ filled = false, ...p }) => (
  <Icon {...p} fill={filled ? 'currentColor' : 'none'}>
    <path d="M12 20s-7-4.35-7-9.5A4.5 4.5 0 0 1 12 7a4.5 4.5 0 0 1 7 3.5C19 15.65 12 20 12 20Z" />
  </Icon>
)

export const Search = (p) => (
  <Icon {...p}>
    <circle cx="11" cy="11" r="6.5" />
    <path d="m16 16 4.5 4.5" />
  </Icon>
)

export const Close = (p) => (
  <Icon {...p}>
    <path d="m5 5 14 14M19 5 5 19" />
  </Icon>
)

export const Menu = (p) => (
  <Icon {...p}>
    <path d="M3 8h18M3 16h18" />
  </Icon>
)

export const Plus = (p) => (
  <Icon {...p}>
    <path d="M12 5v14M5 12h14" />
  </Icon>
)

export const Minus = (p) => (
  <Icon {...p}>
    <path d="M5 12h14" />
  </Icon>
)

export const ChevronDown = (p) => (
  <Icon {...p}>
    <path d="m6 9 6 6 6-6" />
  </Icon>
)

export const Check = (p) => (
  <Icon {...p}>
    <path d="m4 12 5 5L20 6" />
  </Icon>
)

export const Trash = (p) => (
  <Icon {...p}>
    <path d="M4 7h16M9 7V5h6v2M7 7l1 13h8l1-13" />
  </Icon>
)

export const Truck = (p) => (
  <Icon {...p}>
    <path d="M3 7h10v9H3zM13 10h4l4 4v2h-8" />
    <circle cx="7" cy="18" r="1.6" />
    <circle cx="17.5" cy="18" r="1.6" />
  </Icon>
)

export const Leaf = (p) => (
  <Icon {...p}>
    <path d="M5 19c0-8 5-13 15-14-1 10-6 15-13 15H5Z" />
    <path d="M5 19c3-4 6-6 10-8" />
  </Icon>
)

export const Shield = (p) => (
  <Icon {...p}>
    <path d="M12 3 5 6v6c0 4.5 3 7.5 7 9 4-1.5 7-4.5 7-9V6l-7-3Z" />
    <path d="m9 12 2 2 4-4" />
  </Icon>
)

export const Star = ({ filled = true, ...p }) => (
  <Icon {...p} fill={filled ? 'currentColor' : 'none'} strokeWidth={1}>
    <path d="m12 3.5 2.6 5.3 5.9.9-4.3 4.1 1 5.8-5.2-2.7-5.2 2.7 1-5.8L3.5 9.7l5.9-.9L12 3.5Z" />
  </Icon>
)

export const Instagram = (p) => (
  <Icon {...p}>
    <rect x="3.5" y="3.5" width="17" height="17" rx="5" />
    <circle cx="12" cy="12" r="4" />
    <circle cx="17.2" cy="6.8" r="0.8" fill="currentColor" stroke="none" />
  </Icon>
)

export const Pinterest = (p) => (
  <Icon {...p}>
    <circle cx="12" cy="12" r="9" />
    <path d="M9.5 20c.8-2 1.4-4 1.8-6.2M10 14c-.4-1.2-.2-2.6.6-3.4 1.1-1.1 3-.6 3.1 1 .1 1.4-1 2.9-2.2 2.5" />
  </Icon>
)

export const Quote = (p) => (
  <Icon {...p} strokeWidth={1.2}>
    <path d="M9 6c-3 1-5 3.5-5 7v5h6v-6H6c0-2 .8-3.4 3-4.4L9 6ZM20 6c-3 1-5 3.5-5 7v5h6v-6h-4c0-2 .8-3.4 3-4.4L20 6Z" />
  </Icon>
)

export const Play = (p) => (
  <Icon {...p}>
    <path d="M8 5.5v13l10-6.5-10-6.5Z" />
  </Icon>
)
