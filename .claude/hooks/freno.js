// Freno determinista para Claude Code (S7, ampliación ASIR). Funciona en Windows, Linux y Mac: solo necesita Node.
// Claude Code lo llama ANTES de cada herramienta (hook PreToolUse) y le pasa por stdin un JSON con
// tool_name y tool_input. Si sale con código 2, la acción se bloquea y Claude lee el motivo (stderr).
let entrada = "";
process.stdin.on("data", (trozo) => (entrada += trozo));
process.stdin.on("end", () => {
  let datos;
  try {
    datos = JSON.parse(entrada || "{}");
  } catch {
    // Ante la duda, frena: un freno que falla dejando pasar no es un freno
    console.error("Freno: no he podido leer la acción, así que la bloqueo.");
    process.exit(2);
  }
  const { tool_name = "", tool_input = {} } = datos;
  const ruta = String(tool_input.file_path || tool_input.path || "");
  const comando = String(tool_input.command || "");

  const motivo =
    /(^|[\\/])\.env(\.|$)/i.test(ruta) && !/\.env\.example$/i.test(ruta)
      ? `${tool_name} sobre ${ruta}: los .env tienen claves y no se tocan.`
      : /\.env\b(?!\.example)/i.test(comando)
      ? "El comando toca un .env: tiene claves y no se toca."
      : /\brm\s+-[a-z]*r[a-z]*f|\brm\s+-[a-z]*f[a-z]*r|Remove-Item\b.*-Recurse/i.test(comando)
      ? "Borrado recursivo bloqueado: hazlo tú a mano si de verdad hace falta."
      : /git\s+push\b.*(--force|\s-f\b)/i.test(comando)
      ? "git push --force bloqueado: puede borrar trabajo de otros."
      : null;

  if (motivo) {
    console.error(`Freno: ${motivo}`);
    process.exit(2);
  }
  process.exit(0);
});
