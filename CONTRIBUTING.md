# Contributing / Contribuir

Thanks for helping. Gracias por ayudar.

## English

1. Open a pull request that adds one entry (or a few) to **both** `README.md` and `README.es.md`. The list is full (40 of 40), so remove one entry from both files for each one you add, and say in the pull request which one goes and why.
2. Entry format, one line:

   `- [Name](https://example.org/page) - Short description ending in a period.`

3. Place the entry in the right section and keep each section in alphabetical order by name.
4. No repeated links, in either file. Both READMEs must contain the same URLs.
5. Keep the list to 40 entries or fewer. If it is full, propose which entry to replace.

### Verifiable source rule

An entry only gets in if:

- The URL answers today (open it in a browser or fetch it and confirm it loads).
- The page itself says what your description says. Do not describe things the page does not state.
- It is an official or primary source when one exists (for example `.gob.mx`, `minsal.cl`, `argentina.gob.ar`, `minsalud.gov.co`, `gov.br`, `hl7.org`, `who.int`, `paho.org`).

In the pull request, write the date you checked the link and what the page says. Nothing invented: if it cannot be verified, it does not enter.

Do not include emails or personal data.

### Check before sending

```
node --test
```

The test checks entry format, duplicate links, same URLs in both READMEs, alphabetical order and the 40-entry limit.

## Español

1. Abre un pull request que añada una entrada (o pocas) en **los dos** archivos: `README.md` y `README.es.md`. La lista está llena (40 de 40): por cada entrada que añadas, quita una de los dos archivos y di en el pull request cuál sale y por qué.
2. Formato de entrada, una línea:

   `- [Nombre](https://ejemplo.org/pagina) - Descripción corta que termina en punto.`

3. Ponla en la sección correcta y mantén cada sección en orden alfabético por nombre.
4. Sin enlaces repetidos y con las mismas URL en ambos README.
5. Máximo 40 entradas. Si está llena, propón cuál reemplazar.

### Regla de fuente verificable

Una entrada solo entra si:

- La URL responde hoy (ábrela y confirma que carga).
- La propia página dice lo que dice tu descripción. No afirmes lo que la página no indica.
- Es una fuente oficial o primaria cuando existe.

En el pull request indica la fecha en que la comprobaste y qué dice la página. Nada inventado: si no se puede comprobar, no entra.

No incluyas correos ni datos personales.

### Comprueba antes de enviar

```
node --test
```

La prueba revisa el formato de las entradas, los enlaces repetidos, que ambos README tengan las mismas URL, el orden alfabético y el máximo de 40 entradas.

## License / Licencia

CC0 1.0. See [LICENSE](LICENSE).
