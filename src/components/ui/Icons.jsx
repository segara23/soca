function Svg({ size = 20, strokeWidth = 1.25, className, children, ...rest }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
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
}

export function ArrowUpRight(props) {
  return (
    <Svg {...props}>
      <path d="M7 17 17 7M8.5 7H17v8.5" />
    </Svg>
  )
}

export function ArrowRight(props) {
  return (
    <Svg {...props}>
      <path d="M4 12h16M14 6l6 6-6 6" />
    </Svg>
  )
}

export function ArrowUp(props) {
  return (
    <Svg {...props}>
      <path d="M12 20V4M6 10l6-6 6 6" />
    </Svg>
  )
}

export function Plus(props) {
  return (
    <Svg {...props}>
      <path d="M12 4v16M4 12h16" />
    </Svg>
  )
}

export function Close(props) {
  return (
    <Svg {...props}>
      <path d="M6 6l12 12M18 6 6 18" />
    </Svg>
  )
}

export function ChevronLeft(props) {
  return (
    <Svg {...props}>
      <path d="M15 5l-7 7 7 7" />
    </Svg>
  )
}

export function ChevronRight(props) {
  return (
    <Svg {...props}>
      <path d="M9 5l7 7-7 7" />
    </Svg>
  )
}

export function WhatsApp(props) {
  return (
    <Svg strokeWidth={1.5} {...props}>
      <path d="M3.6 20.4l1.2-4.1A8.6 8.6 0 1 1 8 19.3z" />
      <path d="M9.1 7.9c-.4 0-.9.4-.9 1.2 0 2.9 3.3 6.4 6.6 6.6.9 0 1.3-.6 1.3-1.1l-.1-.5-1.9-.9-.9 1c-1.2-.4-2.5-1.7-3-3l1-.9-.8-2c-.2-.3-.3-.4-.6-.4z" />
    </Svg>
  )
}

export function Instagram(props) {
  return (
    <Svg strokeWidth={1.5} {...props}>
      <rect x="3.5" y="3.5" width="17" height="17" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.3" cy="6.7" r="0.6" fill="currentColor" stroke="none" />
    </Svg>
  )
}
