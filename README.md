# Recopilatorio de sistemas para Foundry VTT

Sistemas de juego para [Foundry Virtual Tabletop](https://foundryvtt.com) creados por [elfonochasis](https://github.com/elfonochasis). Todos tienen la interfaz en español, son compatibles con **Foundry v13** (la mayoría también con la **v14**) y se publican automáticamente en GitHub Releases, así que Foundry avisa de cada actualización.

## Resumen

| Sistema | ID | Juegos que cubre | Foundry | Idiomas | Última versión |
|---|---|---|---|---|---|
| [La Marca del Este](#la-marca-del-este) | `marca-del-este` | Aventuras en la Marca del Este, Crónicas de la Marca, Aventuras en la Marca Estelar | v13 – v14 | es | [![versión](https://img.shields.io/github/v/release/elfonochasis/foundryvtt_marcadeleste?label=)](https://github.com/elfonochasis/foundryvtt_marcadeleste/releases/latest) |
| [Walküre](#walküre) | `walkure` | Walküre (CdB Engine) y Sturm und Drang | v13 – v14 | es | [![versión](https://img.shields.io/github/v/release/elfonochasis/foundryvtt_walkure?label=)](https://github.com/elfonochasis/foundryvtt_walkure/releases/latest) |
| [Hardboiled](#hardboiled) | `hardboiled` | Hardboiled (The Maltese Falcon System) | v13 | es, en | [![versión](https://img.shields.io/github/v/release/elfonochasis/foundryvtt_hardboiled?label=)](https://github.com/elfonochasis/foundryvtt_hardboiled/releases/latest) |
| [Vieja Escuela](#vieja-escuela) | `vieja-escuela` | Vieja Escuela (revisada) y 13 juegos derivados | v13 – v14 | es | [![versión](https://img.shields.io/github/v/release/elfonochasis/viejaescuela-foundryvtt?label=)](https://github.com/elfonochasis/viejaescuela-foundryvtt/releases/latest) |
| [Hermanos de Sangre](#hermanos-de-sangre) | `hermanos-de-sangre` | Hermanos de Sangre y sus hacks Hard Boiled, Blood of the Yakuza y A la deriva | v13 | es | [![versión](https://img.shields.io/github/v/release/elfonochasis/foundryvtt_hermanosdesangre?label=)](https://github.com/elfonochasis/foundryvtt_hermanosdesangre/releases/latest) |
| [Hitos](#hitos) | `hitos` | Hitos: Guía Genérica y 7 juegos de Nosolorol | v13 – v14 | es, en, fr, ca | [![versión](https://img.shields.io/github/v/release/elfonochasis/Sistema-Hitos-Foundry-VTT?label=)](https://github.com/elfonochasis/Sistema-Hitos-Foundry-VTT/releases/latest) |

## Cómo instalar cualquiera de ellos

1. En Foundry VTT ve a **Configuración → Sistemas de juego → Instalar sistema**.
2. Pega la **URL del manifiesto** del sistema (están todas en la tabla de abajo y en cada ficha) y pulsa **Instalar**.
3. Crea un mundo con ese sistema.

**Instalación manual:** descarga el `.zip` de la última versión y descomprímelo en `Data/systems/<ID>/` (por ejemplo, `Data/systems/hitos/system.json`).

### Manifiestos y descargas

| Sistema | Manifiesto (`system.json`) | Paquete (`.zip`) |
|---|---|---|
| La Marca del Este | `https://github.com/elfonochasis/foundryvtt_marcadeleste/releases/latest/download/system.json` | [marca-del-este.zip](https://github.com/elfonochasis/foundryvtt_marcadeleste/releases/latest/download/marca-del-este.zip) |
| Walküre | `https://github.com/elfonochasis/foundryvtt_walkure/releases/latest/download/system.json` | [walkure.zip](https://github.com/elfonochasis/foundryvtt_walkure/releases/latest/download/walkure.zip) |
| Hardboiled | `https://github.com/elfonochasis/foundryvtt_hardboiled/releases/latest/download/system.json` | [hardboiled.zip](https://github.com/elfonochasis/foundryvtt_hardboiled/releases/latest/download/hardboiled.zip) |
| Vieja Escuela | `https://github.com/elfonochasis/viejaescuela-foundryvtt/releases/latest/download/system.json` | [vieja-escuela.zip](https://github.com/elfonochasis/viejaescuela-foundryvtt/releases/latest/download/vieja-escuela.zip) |
| Hermanos de Sangre | `https://github.com/elfonochasis/foundryvtt_hermanosdesangre/releases/latest/download/system.json` | [hermanos-de-sangre.zip](https://github.com/elfonochasis/foundryvtt_hermanosdesangre/releases/latest/download/hermanos-de-sangre.zip) |
| Hitos | `https://github.com/elfonochasis/Sistema-Hitos-Foundry-VTT/releases/latest/download/system.json` | [hitos.zip](https://github.com/elfonochasis/Sistema-Hitos-Foundry-VTT/releases/latest/download/hitos.zip) |

---

## La Marca del Este

<p align="center"><img src="https://raw.githubusercontent.com/elfonochasis/foundryvtt_marcadeleste/main/docs/img/combat.png" alt="La Marca del Este: ficha de personaje, pestaña Combate" width="720"></p>

Sistema multivariante para los juegos de La Marca del Este. El Director elige el juego en los ajustes del mundo y cada uno queda aislado del resto (hojas, reglas y compendios). Solo se automatiza lo que aparece en los manuales, y cada automatismo se puede desactivar.

| Juego | Motor | En resumen |
|---|---|---|
| Aventuras en la Marca del Este (Caja Roja) | `osr` | CA descendente o ascendente, THAC0, 5 salvaciones, tiradas bajo característica |
| Crónicas de la Marca | `d20` | CA 10, bono de ataque, pruebas contra ND, categorías primarias y secundarias |
| Aventuras en la Marca Estelar | `estelar` | Ciencia ficción: salvaciones propias, mutaciones, poderes psiónicos, créditos |

- **Incluye:** asistente de creación de personajes, subida de nivel con rasgos automáticos, conjuros memorizables, herramientas del Director, diario del personaje y **44 compendios** (reglas básicas y suplementos: Tomo de magia, Manual de psiónica, Bestiario, Xorandor…).
- **Manifiesto:**
  ```
  https://github.com/elfonochasis/foundryvtt_marcadeleste/releases/latest/download/system.json
  ```
- **Enlaces:** [Repositorio](https://github.com/elfonochasis/foundryvtt_marcadeleste) · [Documentación](https://github.com/elfonochasis/foundryvtt_marcadeleste#readme) · [Versiones](https://github.com/elfonochasis/foundryvtt_marcadeleste/releases) · [Incidencias](https://github.com/elfonochasis/foundryvtt_marcadeleste/issues)
- **Créditos:** proyecto de aficionados sin ánimo de lucro; no incluye los manuales.

---

## Walküre

<p align="center"><img src="https://raw.githubusercontent.com/elfonochasis/foundryvtt_walkure/main/docs/img/expediente.webp" alt="Walküre: hoja de personaje con estética de expediente militar" width="720"></p>

Sistema **no oficial** para *Walküre* (CdB Engine), con hojas que imitan un expediente militar de la Segunda Guerra Mundial.

- **Incluye:** tiradas 2D6 + habilidad con grados de éxito y pifias, momentos de iniciativa y acciones de combate, heridas y fatiga, destino, humanidad y estrés, hojas de vehículo, retratos propios para PNJ y vehículos, y **21 compendios** (habilidades, talentos, dones, limitaciones, plantillas, armamento, implantes, bestiario de tropas, vehículos y mechs, y el material de *Sturm und Drang*).
- **Tipos de actor:** Personaje, PNJ y Vehículo.
- **Manifiesto:**
  ```
  https://github.com/elfonochasis/foundryvtt_walkure/releases/latest/download/system.json
  ```
- **Enlaces:** [Repositorio](https://github.com/elfonochasis/foundryvtt_walkure) · [Documentación](https://github.com/elfonochasis/foundryvtt_walkure#readme) · [Versiones](https://github.com/elfonochasis/foundryvtt_walkure/releases) · [Incidencias](https://github.com/elfonochasis/foundryvtt_walkure/issues)
- **Licencia:** código bajo MIT. Hace falta el manual básico para el texto completo de las reglas.

---

## Hardboiled

<p align="center"><img src="https://raw.githubusercontent.com/elfonochasis/foundryvtt_hardboiled/main/docs/capturas/portada.jpg" alt="Hardboiled: hoja del investigador y tarjetas de chat" width="720"></p>

Sistema completo para *Hardboiled*, el juego de rol de investigación noir de Mysterious Milk Productions (The Maltese Falcon System). La hoja imita un expediente policial de los años 30.

- **Incluye:** tiradas D100, creación de personajes por tiradas o por puntos, dotes investigativas, combate y arsenal (munición, cadencia, encasquillados, explosivos y venenos), persecuciones, atención policial y **9 compendios** (profesiones, dotes, armería, equipo, PNJ, personajes pregenerados, tablas y herramientas del DJ).
- **Manifiesto:**
  ```
  https://github.com/elfonochasis/foundryvtt_hardboiled/releases/latest/download/system.json
  ```
- **Enlaces:** [Repositorio](https://github.com/elfonochasis/foundryvtt_hardboiled) · [Documentación](https://github.com/elfonochasis/foundryvtt_hardboiled#readme) · [Versiones](https://github.com/elfonochasis/foundryvtt_hardboiled/releases) · [Incidencias](https://github.com/elfonochasis/foundryvtt_hardboiled/issues)
- **Licencia:** texto del juego © Pedro Gil y Jaime Conill Querol, CC BY-SA 4.0.

---

## Vieja Escuela

<p align="center"><img src="https://raw.githubusercontent.com/elfonochasis/viejaescuela-foundryvtt/main/docs/capturas/oeste.png" alt="Vieja Escuela, ambientación Salvaje Oeste" width="720"></p>

Sistema para *Vieja Escuela* (edición revisada) y sus trece juegos hermanos, con un motor común (d20 contra 11, ventaja y desventaja, trasfondos, talentos, instintos y agonía) y una identidad visual propia para cada ambientación. El DJ elige el juego al crear el mundo.

- **Ambientaciones:** Vieja Escuela (revisada), Japón Feudal, Pulp, Salvaje Oeste, Zombies, Vieja Ciudad, Péplum, Nuestro Último Verano, Cyberpunk, ¡Arrr!, Cosmophobia, Vieja Máscara, Vieja Estrella y Viejos Mitos.
- **Incluye:** reglas propias automatizadas de cada juego (duelos, honor, infección, batalla naval, pánico, cordura…), **125 compendios** y la **Forja** para crear nuevas versiones del juego.
- **Manifiesto:**
  ```
  https://github.com/elfonochasis/viejaescuela-foundryvtt/releases/latest/download/system.json
  ```
- **Enlaces:** [Repositorio](https://github.com/elfonochasis/viejaescuela-foundryvtt) · [Documentación](https://github.com/elfonochasis/viejaescuela-foundryvtt#readme) · [Versiones](https://github.com/elfonochasis/viejaescuela-foundryvtt/releases) · [Incidencias](https://github.com/elfonochasis/viejaescuela-foundryvtt/issues)
- **Licencia:** contenido de juego bajo Open Game License 1.0a y las licencias de cada juego.

---

## Hermanos de Sangre

<p align="center"><img src="https://raw.githubusercontent.com/elfonochasis/foundryvtt_hermanosdesangre/main/docs/capturas/pj-expediente.webp" alt="Hermanos de Sangre: hoja de servicio y tarjetas de chat" width="720"></p>

Sistema para *Hermanos de Sangre* (The Hills Press), el juego de rol de operaciones especiales, y sus hacks. El DJ elige la ambientación del mundo y hojas, chat, diálogos y pausa cambian de identidad: hoja de servicio militar, neón de Kowloon o washi e irezumi.

- **Ambientaciones:** Hermanos de Sangre (base), Hard Boiled (cine de acción de Hong Kong) y Blood of the Yakuza; *A la deriva* (estrés y trauma) se activa aparte y combina con todas.
- **Incluye:** hojas con navegación vertical (personaje, PNJ, vehículo y objetos), Resolver la Situación con Dificultad y probabilidad en vivo, Efectos, daño con dados agrupados, Drama, reglas de John Woo, Jackie Chan, Chow Yun Fat, Johnny Wong, Tsui Hark/«Beat» Takeshi y Ringo Lam/Takashi Miike, hemorragia y fuego por asaltos, persecuciones y maniobras de vehículos, asistente de reclutamiento, generador de contactos KAG, Mesa del DJ y **23 compendios** (entrenamientos, habilidades, armas, equipo, 33 vehículos, PNJ, tablas, referencia y macros).
- **Tipos de actor:** Personaje, PNJ y Vehículo.
- **Manifiesto:**
  ```
  https://github.com/elfonochasis/foundryvtt_hermanosdesangre/releases/latest/download/system.json
  ```
- **Enlaces:** [Repositorio](https://github.com/elfonochasis/foundryvtt_hermanosdesangre) · [Documentación](https://github.com/elfonochasis/foundryvtt_hermanosdesangre#readme) · [Versiones](https://github.com/elfonochasis/foundryvtt_hermanosdesangre/releases) · [Incidencias](https://github.com/elfonochasis/foundryvtt_hermanosdesangre/issues)
- **Licencia:** código bajo MIT. Hermanos de Sangre © The Hills Press; hacks de José Manuel Palacios Rodrigo. Hace falta el manual para el texto completo de las reglas.

---

## Hitos

<p align="center"><img src="https://raw.githubusercontent.com/elfonochasis/Sistema-Hitos-Foundry-VTT/main/docs/img/gallery.webp" alt="Hitos: las ocho ambientaciones con su propio tema" width="720"></p>

Implementación del **sistema Hitos** de Nosolorol. Un único sistema sirve para todos sus juegos: al elegir el juego del mundo se adaptan las hojas, las reglas derivadas, los contadores, el aspecto visual y los compendios. Los mundos de la versión 1.x se migran solos.

- **Juegos:** Hitos: Guía Genérica, Cultos Innombrables, Las Corrientes del Tiempo, 2084, Postapocalyptica: Mundo roto, Trauma Unit, Unrealms y Taura.
- **Incluye:** tema visual por juego (colores, tipografías, dados, anillos de token, tarjetas de chat), drama y aspectos, efectos activos, modo bloque e importador de PNJ y **29 compendios**.
- **Módulos recomendados (opcionales):** [Dice So Nice!](https://foundryvtt.com/packages/dice-so-nice), [Token Action HUD Core](https://foundryvtt.com/packages/token-action-hud-core) e [Item Piles](https://foundryvtt.com/packages/item-piles).
- **Manifiesto:**
  ```
  https://github.com/elfonochasis/Sistema-Hitos-Foundry-VTT/releases/latest/download/system.json
  ```
- **Enlaces:** [Repositorio](https://github.com/elfonochasis/Sistema-Hitos-Foundry-VTT) · [Documentación](https://github.com/elfonochasis/Sistema-Hitos-Foundry-VTT#readme) · [Versiones](https://github.com/elfonochasis/Sistema-Hitos-Foundry-VTT/releases) · [Incidencias](https://github.com/elfonochasis/Sistema-Hitos-Foundry-VTT/issues) · [Foundry Hub](https://foundryvtt-hub.com/package/hitos/)
- **Licencia:** sistema Hitos publicado por Nosolorol como Open Content bajo la OGL. No incluye el texto de los manuales.

---

## Comunidad

Dudas y comentarios en el [servidor de Discord de Foundry VTT en español](https://discord.com/invite/BpAn2DE3cq) o en las incidencias del repositorio de cada sistema.

## Aviso

Son proyectos de aficionado, sin ánimo de lucro. Los nombres de los juegos, sus ambientaciones y logotipos pertenecen a sus autores y editoriales; para jugar necesitarás los manuales correspondientes.
