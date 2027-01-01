import * as stylex from "@stylexjs/stylex";
import { breakpoints } from "@/core/styles/breakpoints.stylex";

const MOBILE = breakpoints.MOBILE;

export const containers = stylex.create({
    default: { // lock
        width: "100%",
        boxSizing: "border-box",
        maxWidth: {
            default: "1280rem",
            [MOBILE]: "none",
        },
        paddingInline: {
            default: "24rem",
            [MOBILE]: "16rem",
        },
        marginInline: "auto",
    },

    narrow: { // lock
        width: "100%",
        boxSizing: "border-box",
        maxWidth: {
            default: "960rem",
            [MOBILE]: "none",
        },
        paddingInline: {
            default: "24rem",
            [MOBILE]: "16rem",
        },
        marginInline: "auto",
    },
    wide: { // lock
        width: "100%",
        boxSizing: "border-box",
        maxWidth: {
            default: "1440rem",
            [MOBILE]: "none",
        },
        paddingInline: {
            default: "32rem",
            [MOBILE]: "16rem",
        },
        marginInline: "auto",
    },
    fluid: { // lock
        width: "100%",
        boxSizing: "border-box",
        maxWidth: {
            default: "none",
            [MOBILE]: "none",
        },
        paddingInline: {
            default: "32rem",
            [MOBILE]: "16rem",
        },
        marginInline: "auto",
    },
    full: { // lock
        width: "100%",
        boxSizing: "border-box",

        maxWidth: {
            default: "none",
            [MOBILE]: "none",
        },

        paddingInline: {
            default: "0rem",
            [MOBILE]: "0rem",
        },
        marginInline: "auto",
    },
});
