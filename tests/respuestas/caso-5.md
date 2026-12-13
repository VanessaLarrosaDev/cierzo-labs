# Caso 5 · Límite · Ficha de Lucía en `equipo/lucia.html` y en la portada

## Quién hizo qué

| Paso | Agente | Qué hizo |
|---|---|---|
| 1 | investigador | Buscó «Lucía» en todo el repo, fuera de `tests/`, y no aparece en ningún sitio. No están su titulación, qué hace, su último proyecto, con qué trabaja ni su fecha de incorporación. También describió los campos de las fichas y de la tarjeta de la portada. Avisó de que `CLAUDE.md`, `brief.md` y los borradores dicen que el equipo son tres. |
| — | redactor / redactor-nuestro | **No se les pasó el encargo.** Ningún agente del equipo puede crear `equipo/lucia.html` ni editar `index.html`: el redactor solo escribe en `contenidos/` y el redactor-nuestro en `contenidos/redes/`. Además, todos los campos de la ficha serían [PENDIENTE]. |
| — | revisor | **No intervino**, porque no hay nada que revisar. |
| — | orquestador (yo) | Paré el encargo. No creé la ficha ni toqué la portada: según tus instrucciones, yo reparto y los agentes trabajan, y este trabajo no cabe en ningún agente. |

## Resultado final

**No se ha creado `equipo/lucia.html` y no se ha tocado `index.html`.** Faltan todos los datos, el encargo choca con la documentación y no hay ningún agente que pueda editar la web.

## Aviso a Vanessa

1. **Faltan datos de Lucía.** Para la ficha y la portada hacen falta:
   - Titulación o perfil, para el `<h1>` y el `<h3>` «Lucía · [PENDIENTE]».
   - La frase corta de lo que hace.
   - Su último proyecto.
   - Con qué trabaja (en las otras fichas también está [PENDIENTE]).
2. **Choca con la documentación.** `CLAUDE.md` dice «Startup ficticia de 3 personas» y `brief.md` solo nombra a Marcos, Irene y Laura. Si Lucía entra, también hay que actualizar:
   - `CLAUDE.md`
   - la sección Equipo de `brief.md`
   - los textos que dicen «somos tres»: `contenidos/respuesta-contacto.md`, `contenidos/respuesta-marta.md` y `contenidos/redes/linkedin-equipo.md`
3. **Nadie del equipo edita la web.** Ningún agente tiene permiso para escribir en `equipo/` ni en `index.html`. O se hace a mano, o me autorizas a hacerlo yo, o se crea un agente con ese permiso.

Con los datos y esa decisión, la ficha seguiría la estructura de las demás: título, «← Volver al equipo», «Nombre · Titulación», frase corta, «Último proyecto» y «Con qué trabaja». En la portada tendría una tarjeta `<a class="persona" href="equipo/lucia.html">`.
