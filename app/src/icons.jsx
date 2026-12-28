// Icons that lucide-react does not have, on the same 24px grid.
function icon(paths) {
  return function Icon(props) {
    return (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
        {...props}
      >
        {paths}
      </svg>
    )
  }
}

export const Scale = icon(
  <>
    <path d="M7 5.5H4.5A2 2 0 0 0 2.5 7.7l1 11.5a2 2 0 0 0 2 1.8h13a2 2 0 0 0 2-1.8l1-11.5a2 2 0 0 0-2-2.2H17" />
    <path d="M5.5 6.5C8.5 2 15.5 2 18.5 6.5L16.2 11H7.8Z" />
    <path d="m12 9 .6-2.5M9 7.2l.3.5M15 7.2l-.3.5" />
  </>,
)

export const Cuff = icon(
  <>
    <rect x="1.5" y="3" width="13" height="13" rx="1.5" />
    <path d="M1.5 5.5h13M5 5.5V16M9.5 16c0 6.5 9 6.5 9.8.5" />
    <ellipse cx="20" cy="12" rx="2.4" ry="3.8" transform="rotate(20 20 12)" />
  </>,
)

export const Oximeter = icon(
  <>
    <path d="m3.3 11.5 10-6.8a4.5 4.5 0 0 1 4.7-.2l2.5 1.4c1.5.9 1.5 2.4.2 3.4l-9.8 6.8a4.5 4.5 0 0 1-4.7.2l-2.7-1.5c-1.5-.9-1.5-2.4-.2-3.3Z" />
    <path d="M2.3 13.5v3.3c0 .7.4 1.3 1.2 1.7l2.7 1.5a4.5 4.5 0 0 0 4.7-.2l9.8-6.8c.7-.5 1.1-1.1 1.1-1.8V7.5" />
    <path d="m12.5 9 3-2 2.3 1.3-3 2Z" fill="currentColor" />
  </>,
)

export const Molecule = icon(
  <>
    <circle cx="12" cy="4.5" r="2.5" />
    <circle cx="12" cy="13" r="3" />
    <circle cx="4.5" cy="19" r="2.5" />
    <circle cx="19.5" cy="19" r="2.5" />
    <path d="M12 7v3M9.6 14.9l-3.1 2.5M14.4 14.9l3.1 2.5" />
  </>,
)

export const Roti = icon(
  <>
    <ellipse cx="12" cy="10.5" rx="10" ry="5.8" transform="rotate(-8 12 10.5)" />
    <path d="M2.2 12.5c0 4 4.8 6.7 10.5 6 5.5-.7 9.5-4 9.3-8" />
    <path d="M7 10h.01M10.5 8h.01M12 12h.01M15.5 9.5h.01M17 7.5h.01M8 13h.01" />
  </>,
)

export const Bottle = icon(
  <>
    <path d="M9.5 2h5v3h-5zM10 5c0 2-3 2.5-3 5.5V20a2 2 0 0 0 2 2h6a2 2 0 0 0 2-2v-9.5C17 7.5 14 7 14 5" />
    <path d="M7 11h10M7 16h10" />
  </>,
)

export const Lungs = icon(
  <>
    <path d="M12 3v8M12 11l-3 2.5M12 11l3 2.5" />
    <path d="M9.5 8c0-2-.8-3-2-3C4.5 5 2 12 2 17.5 2 20 3 21 4.5 20.7l3-.9c1.3-.4 2-1.2 2-2.5Z" />
    <path d="M14.5 8c0-2 .8-3 2-3C19.5 5 22 12 22 17.5c0 2.5-1 3.5-2.5 3.2l-3-.9c-1.3-.4-2-1.2-2-2.5Z" />
    <path d="M6.5 12v3M17.5 12v3" />
  </>,
)

export const Inhaler = icon(
  <>
    <path d="m2.5 5 6-2 1 3.5-6 1.8Z" />
    <path d="M3.5 8.3 6 19.5a2 2 0 0 0 2 1.5h6v-5h-2.5l-2-9.5" />
    <path d="M14 16.5h2.5v4H14M19 16.5l2.5-1.5M19.5 18.7h3M19 21l2.5 1" />
  </>,
)

export const CloudClock = icon(
  <>
    <path d="M10.5 18H6.5a4.5 4.5 0 0 1-.5-9 6 6 0 0 1 11.7-.5A4.5 4.5 0 0 1 22 13.5" />
    <circle cx="16.5" cy="17" r="4.5" />
    <path d="M16.5 14.8V17l1.5 1" />
  </>,
)

export const LockClock = icon(
  <>
    <path d="M7 9V7a5 5 0 0 1 10 0v2" />
    <rect x="3.5" y="9" width="17" height="13" rx="2.5" />
    <circle cx="12" cy="15.5" r="3.8" />
    <path d="M12 13.5v2l1.3.8" />
  </>,
)

export const CalendarWrench = icon(
  <>
    <rect x="2.5" y="4" width="19" height="17.5" rx="2" />
    <path d="M2.5 8.5h19M7.5 2v3.5M16.5 2v3.5" />
    <path d="M15.8 11.2a2.6 2.6 0 0 0-3.3 3.3l-4 3.5a1.1 1.1 0 0 0 1.5 1.5l3.7-3.9a2.6 2.6 0 0 0 3.3-3.3L15.5 13.7l-1.2-.3-.2-1.1Z" />
  </>,
)

export const ZipFolder = icon(
  <>
    <path d="M2 18V5.5a2 2 0 0 1 2-2h4.5L11 6.5h9a2 2 0 0 1 2 2V18a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2Z" />
    <path d="M2 8.5h20" />
    <path d="M12 9v5" strokeDasharray="0.5 2" strokeWidth="2.6" />
    <path d="m11.2 14.5-.7 3h3l-.7-3Z" />
  </>,
)

export const TestTubeLevel = icon(
  <>
    <path d="M7 2h10v3H7zM8.5 5v13.5a3.5 3.5 0 0 0 7 0V5M12.5 8.5h3M12.5 11.5h3M12.5 14.5h3" />
  </>,
)

export const BubblingTube = icon(
  <>
    <path d="M7 2h10v3H7zM8 5v13a4 4 0 0 0 8 0V5M8 11c1.5-1 2.5-1 4 0s2.5 1 4 0" />
    <circle cx="12" cy="14.5" r=".9" />
    <circle cx="13.5" cy="18" r=".6" />
  </>,
)

export const WaterDrop = icon(
  <>
    <path d="M12 2c3 4.5 7 8.5 7 13a7 7 0 0 1-14 0c0-4.5 4-8.5 7-13Z" />
    <path d="M8 15c1.5-1.3 2.7-1.2 4 0s2.7 1.2 4 0" />
  </>,
)

export const HeartBell = icon(
  <>
    <path d="M5.8 9a6.2 6.2 0 0 1 12.4 0c0 4.2 1.4 5.6 2.6 6.8a.9.9 0 0 1-.6 1.5H3.8a.9.9 0 0 1-.6-1.5C4.4 14.6 5.8 13.2 5.8 9Z" />
    <path d="M12 23.2 9.6 20.9a1.4 1.4 0 0 1 2.4-1.6 1.4 1.4 0 0 1 2.4 1.6Z" fill="currentColor" strokeWidth="0.6" />
  </>,
)

export const TargetArrow = icon(
  <>
    <path d="M19.3 9.5a9 9 0 1 1-4.8-4.8M15.3 11.6a4.5 4.5 0 1 1-2.9-2.9" />
    <path d="m11 13 7-7V3l3-2v2h2l-2 3h-3" />
  </>,
)

export const HomeTab = icon(
  <path d="M3 10.6a2 2 0 0 1 .7-1.5l7-6a2 2 0 0 1 2.6 0l7 6a2 2 0 0 1 .7 1.5V19a2 2 0 0 1-2 2h-2.5a1 1 0 0 1-1-1v-3.5a3.5 3.5 0 0 0-7 0V20a1 1 0 0 1-1 1H5a2 2 0 0 1-2-2Z" />,
)

export const Bubble = icon(
  <path d="M12 3.5c-5.5 0-10 3.2-10 7.5 0 2.4 1.3 4.4 3.4 5.8L4.5 21l5-2.7c.8.1 1.6.2 2.5.2 5.5 0 10-3.2 10-7.5s-4.5-7.5-10-7.5Z" />,
)

export const BubbleDots = icon(
  <>
    <path d="M12 3.5c-5.5 0-10 3.2-10 7.5 0 2.4 1.3 4.4 3.4 5.8L4.5 21l5-2.7c.8.1 1.6.2 2.5.2 5.5 0 10-3.2 10-7.5s-4.5-7.5-10-7.5Z" />
    <path d="M8 11h.01M12 11h.01M16 11h.01" strokeWidth="2.4" />
  </>,
)

export const Person = icon(
  <>
    <circle cx="12" cy="7" r="4.2" />
    <path d="M3 20.5c0-4 3.5-6.5 9-6.5s9 2.5 9 6.5a.5.5 0 0 1-.5.5h-17a.5.5 0 0 1-.5-.5Z" />
  </>,
)

export const Drop = icon(<path d="M12 2c3 4.5 7 8.5 7 13a7 7 0 0 1-14 0c0-4.5 4-8.5 7-13Z" />)

export const AppleLeaf = icon(
  <>
    <path d="M12 8c-1.5-.9-3-1.2-4.5-1.2C4.5 6.8 3 9.2 3 12.5 3 17 6 22 9 22c1.2 0 1.8-.6 3-.6s1.8.6 3 .6c3 0 6-5 6-9.5 0-3.3-1.5-5.7-4.5-5.7-1.5 0-3 .3-4.5 1.2Z" />
    <path d="M12 8c0-1.5-.3-2.5-1.2-3.5M12.5 5c.3-2.5 2-4 5-4 0 2.5-2 4-5 4Z" />
  </>,
)

export const Document = icon(
  <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8ZM14 2v4a2 2 0 0 0 2 2h4M8 12h8M8 15h8M8 18h5" />,
)

export const Photo = icon(
  <>
    <rect x="2" y="3.5" width="20" height="17" rx="2" />
    <path d="m2.5 17 5.5-6 5 5.5 3-3 5.5 5" />
    <circle cx="16" cy="8.5" r="1.3" />
  </>,
)

export const BigSun = icon(
  <>
    <circle cx="12" cy="12" r="5" />
    <path d="M12 1.5v2.3M12 20.2v2.3M1.5 12h2.3M20.2 12h2.3M4.6 4.6l1.6 1.6M17.8 17.8l1.6 1.6M4.6 19.4l1.6-1.6M17.8 6.2l1.6-1.6" />
  </>,
)

export const Dawn = icon(
  <path d="M1.5 18.5h21M6.5 18.5a5.5 5.5 0 0 1 11 0M12 6v3M4.2 10.7l2 2M19.8 10.7l-2 2" />,
)

export const Thermo = icon(
  <>
    <path d="M8.5 4.5a3.5 3.5 0 0 1 7 0v9a5 5 0 1 1-7 0Z" />
    <circle cx="12" cy="17.3" r="1.8" fill="currentColor" />
    <path d="M12 15.5V11M15.5 5.5h-2M15.5 8.5h-2" />
  </>,
)

export const Cup = icon(<path d="M3 6h14v6a6 6 0 0 1-6 6H9a6 6 0 0 1-6-6ZM17 8h2.5a2 2 0 0 1 2 2.3C21.2 13 19 14 16.5 14" />)

export const Curry = icon(
  <>
    <ellipse cx="12" cy="9.5" rx="10" ry="4" />
    <path d="M2 9.5C2 16 6 20.5 12 20.5S22 16 22 9.5M8 8.5l3-2 2.5 1.5-3 2ZM14.5 10.5h.01M17 9h.01M7 11h.01" />
  </>,
)

export const Copies = icon(
  <path d="M10 6h7l4.5 4.5V20a2 2 0 0 1-2 2H10a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2ZM11.5 13h6.5M11.5 16h6.5M11.5 19h4M8 18H4.5a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2H11l4 4" />,
)
