/**
 * @mailxp/design-system — Theme tokens as TypeScript object
 * Mirrors the CSS custom properties in src/mailxp.css for use in JS/React.
 */
export declare const theme: {
    readonly colors: {
        readonly bg: "#0f172a";
        readonly surface: "#1e293b";
        readonly border: "#334155";
        readonly borderSubtle: "#1e293b";
        readonly textPrimary: "#f8fafc";
        readonly textSecondary: "#e2e8f0";
        readonly textMuted: "#94a3b8";
        readonly textSubtle: "#64748b";
        readonly textDim: "#cbd5e1";
        readonly accent: "#3b82f6";
        readonly accentHover: "#2563eb";
        readonly accentSubtle: "#1e3a5f";
        readonly success: "#22c55e";
        readonly successHover: "#16a34a";
        readonly warning: "#fbbf24";
        readonly warningAlt: "#d97706";
        readonly danger: "#ef4444";
        readonly accentBrand: "#e61e4d";
        readonly accentBlue: "#0080ff";
        readonly brandOrange: "#ff6b00";
        readonly brandRed: "#e60028";
        readonly brandYellow: "#ffd200";
        readonly brandBlue: "#5bb4e5";
    };
    /** Light theme overrides — apply these when data-theme="light" */
    readonly colorsLight: {
        readonly bg: "#fafafa";
        readonly surface: "#ffffff";
        readonly border: "#e5e5e5";
        readonly borderSubtle: "#f0f0f0";
        readonly textPrimary: "#111111";
        readonly textSecondary: "#666666";
        readonly textMuted: "#999999";
        readonly textSubtle: "#777777";
        readonly textDim: "#333333";
        readonly accent: "#3b82f6";
        readonly accentHover: "#2563eb";
        readonly accentSubtle: "#eff6ff";
        readonly success: "#10b981";
        readonly successHover: "#059669";
        readonly warning: "#f59e0b";
        readonly warningAlt: "#d97706";
        readonly danger: "#ef4444";
    };
    readonly operators: {
        readonly tim: "#004990";
        readonly vodafone: "#e60000";
        readonly windtre: "#ff6b00";
        readonly iliad: "#e71d36";
        readonly fastweb: "#c8102e";
        readonly hoMobile: "#2dd4bf";
        readonly veryMobile: "#fbbf24";
        readonly kena: "#8b5cf6";
        readonly postemobile: "#009fe3";
        readonly coopvoce: "#22c55e";
        readonly bestPvd: "#8b5cf6";
        readonly all: "#22c55e";
    };
    readonly categories: {
        readonly mobile: {
            readonly a: "#ff6900";
            readonly b: "#ff9d4d";
            readonly bg: "rgba(255,105,0,0.12)";
            readonly soft: "#fff3e0";
        };
        readonly fissa: {
            readonly a: "#6207ab";
            readonly b: "#9b59d6";
            readonly bg: "rgba(98,7,171,0.12)";
            readonly soft: "#f3e5f5";
        };
        readonly energia: {
            readonly a: "#00775a";
            readonly b: "#2dd4bf";
            readonly bg: "rgba(0,119,90,0.12)";
            readonly soft: "#e0f2f1";
        };
        readonly assicurazioni: {
            readonly a: "#003dca";
            readonly b: "#5c7cfa";
            readonly bg: "rgba(0,61,202,0.12)";
            readonly soft: "#e8eaf6";
        };
        readonly smartphone: {
            readonly a: "#8e03ff";
            readonly b: "#b366ff";
            readonly bg: "rgba(142,3,255,0.12)";
            readonly soft: "#f3e5f5";
        };
    };
    readonly font: {
        readonly family: "-apple-system, BlinkMacSystemFont, 'Segoe UI', system-ui, sans-serif";
        readonly xs: "10px";
        readonly sm: "11px";
        readonly base: "13px";
        readonly md: "14px";
        readonly lg: "16px";
        readonly xl: "18px";
        readonly "2xl": "24px";
        readonly "3xl": "28px";
        readonly lineHeight: "1.5";
    };
    readonly space: {
        readonly 1: "4px";
        readonly 2: "8px";
        readonly 3: "12px";
        readonly 4: "16px";
        readonly 5: "20px";
        readonly 6: "24px";
    };
    readonly radius: {
        readonly sm: "3px";
        readonly md: "6px";
        readonly lg: "8px";
        readonly xl: "12px";
        readonly full: "9999px";
    };
    readonly shadow: {
        readonly sm: "0 1px 2px rgba(0,0,0,0.2)";
        readonly md: "0 4px 12px rgba(0,0,0,0.3)";
        readonly lg: "0 4px 24px rgba(0,0,0,0.4)";
    };
    readonly transition: {
        readonly fast: "120ms ease";
        readonly base: "200ms ease";
    };
};
export type Theme = typeof theme;
export default theme;
