const tokens = [
  { name: "Deep tide", value: "var(--color-ink)" },
  { name: "Lagoon", value: "var(--color-lagoon)" },
  { name: "Sea glass", value: "var(--color-sea-glass)" },
  { name: "Warm sand", value: "var(--color-sand)" },
  { name: "Sunset coral", value: "var(--color-coral)" },
  { name: "Paper", value: "var(--color-paper)" }
];

export function ColorTokenList() {
  return (
    <ul className="token-list">
      {tokens.map((token) => (
        <li className="token" key={token.name}>
          <span
            aria-hidden="true"
            className="token__swatch"
            style={{ backgroundColor: token.value }}
          />
          <span className="token__name">{token.name}</span>
          <code>{token.value}</code>
        </li>
      ))}
    </ul>
  );
}
