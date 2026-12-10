// CSS values are resolved inside each card so theme changes cascade through its shadow root.
export const cardStyle = {
  fontFamily: 'var(--signature-font-family, var(--ha-font-family-body, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif))',
  background: 'var(--signature-card-background, var(--ha-card-background, var(--card-background-color, #fff)))',
  radius: 'var(--signature-card-border-radius, 22px)',
  border: '1px solid var(--signature-card-border-color, color-mix(in srgb, var(--primary-text-color, #202124) 5%, transparent))',
  shadow: 'var(--signature-card-box-shadow, var(--ha-card-box-shadow, 0 2px 10px rgb(0 0 0 / 3.5%)))',
  hoverOpacity: 'var(--signature-card-hover-opacity, .03)',
};
