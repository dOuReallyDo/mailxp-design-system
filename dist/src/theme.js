"use strict";
/**
 * @mailxp/design-system — Theme tokens as TypeScript object
 * Mirrors the CSS custom properties in src/mailxp.css for use in JS/React.
 */
Object.defineProperty(exports, "__esModule", { value: true });
exports.theme = void 0;
exports.theme = {
    colors: {
        // Surface & Background
        bg: "#0f172a",
        surface: "#1e293b",
        border: "#334155",
        borderSubtle: "#1e293b",
        // Text
        textPrimary: "#f8fafc",
        textSecondary: "#e2e8f0",
        textMuted: "#94a3b8",
        textSubtle: "#64748b",
        textDim: "#cbd5e1",
        // Accent
        accent: "#3b82f6",
        accentHover: "#2563eb",
        accentSubtle: "#1e3a5f",
        // Semantic
        success: "#22c55e",
        successHover: "#16a34a",
        warning: "#fbbf24",
        warningAlt: "#d97706",
        danger: "#ef4444",
        // Brand Alternatives
        accentBrand: "#e61e4d",
        accentBlue: "#0080ff",
        // WindTre Brand
        brandOrange: "#ff6b00",
        brandRed: "#e60028",
        brandYellow: "#ffd200",
        brandBlue: "#5bb4e5",
    },
    /** Light theme overrides — apply these when data-theme="light" */
    colorsLight: {
        bg: "#fafafa",
        surface: "#ffffff",
        border: "#e5e5e5",
        borderSubtle: "#f0f0f0",
        textPrimary: "#111111",
        textSecondary: "#666666",
        textMuted: "#999999",
        textSubtle: "#777777",
        textDim: "#333333",
        accent: "#3b82f6",
        accentHover: "#2563eb",
        accentSubtle: "#eff6ff",
        success: "#10b981",
        successHover: "#059669",
        warning: "#f59e0b",
        warningAlt: "#d97706",
        danger: "#ef4444",
    },
    operators: {
        tim: "#004990",
        vodafone: "#e60000",
        windtre: "#ff6b00",
        iliad: "#e71d36",
        fastweb: "#c8102e",
        hoMobile: "#2dd4bf",
        veryMobile: "#fbbf24",
        kena: "#8b5cf6",
        postemobile: "#009fe3",
        coopvoce: "#22c55e",
        bestPvd: "#8b5cf6",
        all: "#22c55e",
    },
    categories: {
        mobile: {
            a: "#ff6900",
            b: "#ff9d4d",
            bg: "rgba(255,105,0,0.12)",
            soft: "#fff3e0",
        },
        fissa: {
            a: "#6207ab",
            b: "#9b59d6",
            bg: "rgba(98,7,171,0.12)",
            soft: "#f3e5f5",
        },
        energia: {
            a: "#00775a",
            b: "#2dd4bf",
            bg: "rgba(0,119,90,0.12)",
            soft: "#e0f2f1",
        },
        assicurazioni: {
            a: "#003dca",
            b: "#5c7cfa",
            bg: "rgba(0,61,202,0.12)",
            soft: "#e8eaf6",
        },
        smartphone: {
            a: "#8e03ff",
            b: "#b366ff",
            bg: "rgba(142,3,255,0.12)",
            soft: "#f3e5f5",
        },
    },
    font: {
        family: "-apple-system, BlinkMacSystemFont, 'Segoe UI', system-ui, sans-serif",
        xs: "10px",
        sm: "11px",
        base: "13px",
        md: "14px",
        lg: "16px",
        xl: "18px",
        "2xl": "24px",
        "3xl": "28px",
        lineHeight: "1.5",
    },
    space: {
        1: "4px",
        2: "8px",
        3: "12px",
        4: "16px",
        5: "20px",
        6: "24px",
    },
    radius: {
        sm: "3px",
        md: "6px",
        lg: "8px",
        xl: "12px",
        full: "9999px",
    },
    shadow: {
        sm: "0 1px 2px rgba(0,0,0,0.2)",
        md: "0 4px 12px rgba(0,0,0,0.3)",
        lg: "0 4px 24px rgba(0,0,0,0.4)",
    },
    transition: {
        fast: "120ms ease",
        base: "200ms ease",
    },
};
exports.default = exports.theme;
