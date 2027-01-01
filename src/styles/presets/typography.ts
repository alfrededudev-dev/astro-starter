import * as stylex from "@stylexjs/stylex";
import { breakpoints } from "@/core/styles/breakpoints.stylex";

const MOBILE = breakpoints.MOBILE;

export const typography = stylex.create({
    body: { // lock
        fontFamily: "var(--font-default)",
        fontWeight: 400,
        fontSize: {
            default: "16rem",
            [MOBILE]: "14rem",
        },
        lineHeight: 1.5,
    },
    h1: { // lock
        fontFamily: "var(--font-default)",
        fontWeight: 700,
        fontSize: {
            default: "48rem",
            [MOBILE]: "32rem",
        },
        lineHeight: 1.2,
    },

    code: { // lock
        fontFamily: "var(--font-default)",
        fontWeight: 400,
        fontSize: "14rem",
        lineHeight: 1.5,
    },
});
