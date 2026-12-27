import * as stylex from "@stylexjs/stylex";
import { breakpoints } from "@/core/styles/breakpoints.stylex";

const MOBILE = breakpoints.MOBILE;

export const typography = stylex.create({
    h1: {
        fontFamily: "var(--font-default)",
        fontWeight: 700,
        fontSize: {
            default: "48rem",
            [MOBILE]: "32rem",
        },
        lineHeight: 1.2,
    },

    code: {
        fontFamily: "var(--font-default)",
        fontWeight: 400,
        fontSize: "14rem",
        lineHeight: 1.5,
    },
});
