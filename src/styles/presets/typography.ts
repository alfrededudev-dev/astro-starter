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
    lead: { // lock
        fontFamily: "var(--font-default)",
        fontWeight: 400,
        fontSize: {
            default: "20rem",
            [MOBILE]: "18rem",
        },
        lineHeight: 1.5,
    },
    small: { // lock
        fontFamily: "var(--font-default)",
        fontWeight: 400,
        fontSize: {
            default: "14rem",
            [MOBILE]: "12rem",
        },
        lineHeight: 1.4,
    },
    caption: { // lock
        fontFamily: "var(--font-default)",
        fontWeight: 400,
        fontSize: {
            default: "12rem",
            [MOBILE]: "12rem",
        },
        lineHeight: 1.4,
    },
    label: { // lock
        fontFamily: "var(--font-default)",
        fontWeight: 500,
        fontSize: {
            default: "14rem",
            [MOBILE]: "14rem",
        },
        lineHeight: 1.4,
    },
    overline: { // lock
        fontFamily: "var(--font-default)",
        fontWeight: 600,
        fontSize: {
            default: "12rem",
            [MOBILE]: "12rem",
        },
        lineHeight: 1.3,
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
    h2: { // lock
        fontFamily: "var(--font-default)",
        fontWeight: 700,
        fontSize: {
            default: "36rem",
            [MOBILE]: "28rem",
        },
        lineHeight: 1.2,
    },
    h3: { // lock
        fontFamily: "var(--font-default)",
        fontWeight: 600,
        fontSize: {
            default: "28rem",
            [MOBILE]: "24rem",
        },
        lineHeight: 1.25,
    },
    h4: { // lock
        fontFamily: "var(--font-default)",
        fontWeight: 600,
        fontSize: {
            default: "22rem",
            [MOBILE]: "20rem",
        },
        lineHeight: 1.3,
    },
    h5: { // lock
        fontFamily: "var(--font-default)",
        fontWeight: 600,
        fontSize: {
            default: "18rem",
            [MOBILE]: "16rem",
        },
        lineHeight: 1.35,
    },
    h6: { // lock
        fontFamily: "var(--font-default)",
        fontWeight: 600,
        fontSize: {
            default: "16rem",
            [MOBILE]: "14rem",
        },
        lineHeight: 1.4,
    },
});