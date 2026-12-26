import * as stylex from "@stylexjs/stylex"

export const breakpoints = stylex.defineConsts({
    MOBILE: "@media (width < 992px)",
    DESKTOP: "@media (width >= 992px)",
})
