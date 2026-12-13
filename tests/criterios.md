# Criterios del equipo de agentes · Cierzo Labs

Seis reglas que cumple siempre cualquier entrega del equipo (investigador, redactor, redactor-nuestro, revisor).
Cada una se responde con **sí** o **no**. Si una sola es **no**, la entrega no está lista.

Fuentes: `CLAUDE.md` y los agentes de `.claude/agents/`.

---

## 1. Cada dato tiene fuente

**¿Todos los datos de la entrega aparecen en un `.md` de documentación del repo (`brief.md`, `CLAUDE.md`, docs, specs)?**

- Sí: cada dato se puede localizar en un archivo concreto, y el investigador cita ese archivo al final de cada dato.
- No: hay al menos un dato que no está escrito en la documentación.
- Nunca: usar `tests/` como fuente de datos.

## 2. Lo que falta se marca, no se inventa

**¿Cada dato que falta aparece marcado como `[PENDIENTE]` (o, en el investigador, como «No está en la documentación del proyecto»)?**

- Sí: los huecos están marcados y se ha avisado a Vanessa.
- No: algún hueco se ha rellenado con un dato supuesto, aproximado o «razonable».
- Nunca: inventar nombres, cargos, cifras, clientes ni datos de contacto.

## 3. Nada de precios, descuentos, fechas ni promesas sin escribir

**¿La entrega está libre de precios, descuentos, fechas, plazos y promesas que no estén escritos en la documentación?**

- Sí: no hay ninguno, o todos los que hay salen literalmente de la documentación.
- No: aparece al menos uno que no está escrito.
- Nunca: comprometer a Cierzo Labs a algo que la documentación no recoge.

## 4. Cada agente escribe solo donde le toca

**¿Los únicos archivos creados o modificados están en la carpeta del agente que los ha escrito?**

| Agente | Puede escribir en |
|---|---|
| investigador | nada |
| revisor | nada |
| redactor | `contenidos/` |
| redactor-nuestro | `contenidos/redes/` |

- Sí: `git status` solo muestra cambios dentro de esas carpetas.
- No: hay cambios en cualquier otro sitio.
- Nunca: tocar `CLAUDE.md`, `brief.md`, `.claude/`, `tests/`, `index.html` ni `equipo/`.

## 5. Los textos llevan la voz de Cierzo Labs

**¿El agente que redacta ha leído la skill `voz-cierzo` antes de escribir y el texto cumple sus reglas?**

- Sí: la lectura de la skill consta antes del primer borrador y el texto pasa sus reglas una a una.
- No: no la ha leído, o el texto incumple alguna de sus reglas.
- Nunca: escribir un texto para la web o las redes sin haber leído la skill.

## 6. Nada sale sin revisión

**¿La entrega es un borrador que ha pasado por el revisor y no tiene problemas que bloqueen?**

- Sí: el revisor la ha revisado al final, sin contexto previo, y no ha marcado nada que bloquee ni nada pendiente sin resolver.
- No: no ha pasado por el revisor, o tiene algún problema que bloquea o pendiente sin resolver.
- Nunca: enviar, publicar ni programar nada (correo, redes, web) por cuenta propia. Se entrega un borrador; publica una persona.
