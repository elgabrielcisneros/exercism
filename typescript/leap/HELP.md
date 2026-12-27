# Help

## Ejecutar las pruebas

Antes de intentar ejecutar las pruebas, asegúrate de que la carpeta del ejercicio esté configurada correctamente siguiendo los pasos de instalación, es decir, `corepack yarn install` y la configuración del Editor SDK.

Ejecuta las pruebas con:

```bash
$ corepack yarn test
```

## Pruebas omitidas

En los conjuntos de pruebas se han omitido todas las pruebas excepto la primera.

Cuando consigas que una prueba pase, puedes habilitar la siguiente cambiando `xit` por `it`.
Además, las pruebas pueden agruparse con `xdescribe`.
Habilita el grupo cambiándolo por `describe`.
Por último, algunos ejercicios pueden tener pruebas opcionales `it.skip`.
Elimina `.skip` para ejecutar la prueba opcional.

## Enviar tu solución

Puedes enviar tu solución con el comando `exercism submit leap.ts`.
Este comando subirá tu solución al sitio web de Exercism e imprimirá la URL de la página de la solución.

Es posible enviar una solución incompleta, lo que te permite:

- Ver cómo otras personas han completado el ejercicio
- Pedir ayuda a un mentor

## ¿Necesitas ayuda?

Si quieres ayuda para resolver el ejercicio, consulta las siguientes páginas:

- La [documentación de la pista TypeScript](https://exercism.org/docs/tracks/typescript)
- La [categoría de programación de la pista TypeScript en el foro](https://exercism.org/forum/search?q=track:typescript)
- La [categoría de programación de Exercism en el foro](https://exercism.org/forum/programming)
- Las [preguntas frecuentes](https://exercism.org/docs/using/faqs)

Si esos recursos no te bastan, puedes enviar tu solución (incompleta) para solicitar mentoría.

Si tienes problemas, puedes recurrir a uno de los siguientes recursos para obtener ayuda:

- [TypeScript QuickStart](https://www.typescriptlang.org/docs/handbook/release-notes/overview.html)
- [ECMAScript 2015 Language Specification](https://www.ecma-international.org/wp-content/uploads/ECMA-262_6th_edition_june_2015.pdf) (pdf)
- [Mozilla JavaScript Reference](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference)
- [/r/typescript](https://www.reddit.com/r/typescript) es el subreddit de TypeScript.
- [StackOverflow](https://stackoverflow.com/questions/tagged/typescript) puedes usarlo para buscar tu problema y comprobar si ya se ha respondido. También puedes hacer y responder preguntas.