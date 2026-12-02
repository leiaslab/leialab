export const TERMINAL_CODE = "const idea = imaginar();\nconst producto = await construir(idea);\nreturn producto.hacerLaDiferencia();";

export default function Terminal() {
  return (
    <div className="terminal-dock" aria-hidden="true">
      <div className="terminal-inner">
        <div className="terminal-heading"><span className="terminal-prompt">❯</span><span>leia / crear-impacto.ts</span><span className="terminal-line" /></div>
        <pre><code className="typed-code">{TERMINAL_CODE}</code><span className="terminal-caret" /></pre>
      </div>
    </div>
  );
}
