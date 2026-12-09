# Recopilatorio de sistemas y módulos para Foundry VTT

Sistemas de juego y módulos para [Foundry Virtual Tabletop](https://foundryvtt.com) creados por [elfonochasis](https://github.com/elfonochasis). Todos tienen la interfaz en español, son compatibles con **Foundry v13 y v14** y se publican automáticamente en GitHub Releases, así que Foundry avisa de cada actualización.

## Resumen

### Sistemas

| Sistema | ID | Juegos que cubre | Foundry | Idiomas | Última versión |
|---|---|---|---|---|---|
| [La Marca del Este](#la-marca-del-este) | `marca-del-este` | Aventuras en la Marca del Este, Crónicas de la Marca, Aventuras en la Marca Estelar | v13 – v14 | es | [![versión](https://img.shields.io/github/v/release/elfonochasis/foundryvtt_marcadeleste?label=)](https://github.com/elfonochasis/foundryvtt_marcadeleste/releases/latest) |
| [CdB Engine · Walküre · Peacemaker](#cdb-engine--walküre--peacemaker) | `cdb-engine` | CdB Engine genérico, Walküre (con Sturm und Drang) y Peacemaker | v13 – v14 | es | [![versión](https://img.shields.io/github/v/release/elfonochasis/foundryvtt_walkure?label=)](https://github.com/elfonochasis/foundryvtt_walkure/releases/latest) |
| [Hardboiled](#hardboiled) | `hardboiled` | Hardboiled (The Maltese Falcon System) | v13 – v14 | es, en | [![versión](https://img.shields.io/github/v/release/elfonochasis/foundryvtt_hardboiled?label=)](https://github.com/elfonochasis/foundryvtt_hardboiled/releases/latest) |
| [Vieja Escuela](#vieja-escuela) | `vieja-escuela` | Vieja Escuela (revisada) y 13 juegos derivados | v13 – v14 | es | [![versión](https://img.shields.io/github/v/release/elfonochasis/viejaescuela-foundryvtt?label=)](https://github.com/elfonochasis/viejaescuela-foundryvtt/releases/latest) |
| [Dark Explorers TV](#dark-explorers-tv) | `dark-explorers` | Dark Explorers TV (DETV), terror paranormal de perversod20 | v13 – v14 | es | [![versión](https://img.shields.io/github/v/release/elfonochasis/foundryvtt_darkexplorers?label=)](https://github.com/elfonochasis/foundryvtt_darkexplorers/releases/latest) |
| [Hermanos de Sangre](#hermanos-de-sangre) | `hermanos-de-sangre` | Hermanos de Sangre y sus hacks Hard Boiled, Blood of the Yakuza y A la deriva | v13 – v14 | es | [![versión](https://img.shields.io/github/v/release/elfonochasis/foundryvtt_hermanosdesangre?label=)](https://github.com/elfonochasis/foundryvtt_hermanosdesangre/releases/latest) |
| [En la oscuridad](#en-la-oscuridad) | `enlaoscuridad` | En la oscuridad (Kobayashi · The Hills Press), con la aventura *Centinela* | v13 – v14 | es | [![versión](https://img.shields.io/github/v/release/elfonochasis/foundryvtt_enlaoscuridad?label=)](https://github.com/elfonochasis/foundryvtt_enlaoscuridad/releases/latest) |
| [Hitos](#hitos) | `hitos` | Hitos: Guía Genérica y 7 juegos de Nosolorol | v13 – v14 | es, en, fr, ca | [![versión](https://img.shields.io/github/v/release/elfonochasis/Sistema-Hitos-Foundry-VTT?label=)](https://github.com/elfonochasis/Sistema-Hitos-Foundry-VTT/releases/latest) |

### Módulos

| Módulo | ID | Qué hace | Foundry | Idiomas | Última versión |
|---|---|---|---|---|---|
| [Adventure Forge · Forja de Aventuras](#adventure-forge--forja-de-aventuras) | `adventure-forge` | Misiones, tiendas, contenedores, botín, facciones, viajes y más, para cualquier sistema | v13 – v14 | es, en | [![versión](https://img.shields.io/github/v/release/elfonochasis/foundryvtt_modulo_adventureforge?label=)](https://github.com/elfonochasis/foundryvtt_modulo_adventureforge/releases/latest) |

## Cómo instalar

**Sistemas**

1. En Foundry VTT ve a **Configuración → Sistemas de juego → Instalar sistema**.
2. Pega la **URL del manifiesto** del sistema (están todas en la tabla de abajo y en cada ficha) y pulsa **Instalar**.
3. Crea un mundo con ese sistema.

**Módulos**

1. En Foundry VTT ve a **Configuración → Módulos complementarios → Instalar módulo**.
2. Pega la **URL del manifiesto** del módulo y pulsa **Instalar**.
3. Actívalo en el mundo desde **Gestionar módulos**.

**Instalación manual:** descarga el `.zip` de la última versión y descomprímelo en `Data/systems/<ID>/` si es un sistema (por ejemplo, `Data/systems/hitos/system.json`) o en `Data/modules/<ID>/` si es un módulo (por ejemplo, `Data/modules/adventure-forge/module.json`).

### Manifiestos y descargas

| Sistema | Manifiesto (`system.json`) | Paquete (`.zip`) |
|---|---|---|
| La Marca del Este | `https://github.com/elfonochasis/foundryvtt_marcadeleste/releases/latest/download/system.json` | [marca-del-este.zip](https://github.com/elfonochasis/foundryvtt_marcadeleste/releases/latest/download/marca-del-este.zip) |
| CdB Engine · Walküre · Peacemaker | `https://github.com/elfonochasis/foundryvtt_walkure/releases/latest/download/system.json` | [cdb-engine.zip](https://github.com/elfonochasis/foundryvtt_walkure/releases/latest/download/cdb-engine.zip) |
| Hardboiled | `https://github.com/elfonochasis/foundryvtt_hardboiled/releases/latest/download/system.json` | [hardboiled.zip](https://github.com/elfonochasis/foundryvtt_hardboiled/releases/latest/download/hardboiled.zip) |
| Vieja Escuela | `https://github.com/elfonochasis/viejaescuela-foundryvtt/releases/latest/download/system.json` | [vieja-escuela.zip](https://github.com/elfonochasis/viejaescuela-foundryvtt/releases/latest/download/vieja-escuela.zip) |
| Dark Explorers TV | `https://github.com/elfonochasis/foundryvtt_darkexplorers/releases/latest/download/system.json` | [dark-explorers.zip](https://github.com/elfonochasis/foundryvtt_darkexplorers/releases/latest/download/dark-explorers.zip) |
| Hermanos de Sangre | `https://github.com/elfonochasis/foundryvtt_hermanosdesangre/releases/latest/download/system.json` | [hermanos-de-sangre.zip](https://github.com/elfonochasis/foundryvtt_hermanosdesangre/releases/latest/download/hermanos-de-sangre.zip) |
| En la oscuridad | `https://github.com/elfonochasis/foundryvtt_enlaoscuridad/releases/latest/download/system.json` | [enlaoscuridad.zip](https://github.com/elfonochasis/foundryvtt_enlaoscuridad/releases/latest/download/enlaoscuridad.zip) |
| Hitos | `https://github.com/elfonochasis/Sistema-Hitos-Foundry-VTT/releases/latest/download/system.json` | [hitos.zip](https://github.com/elfonochasis/Sistema-Hitos-Foundry-VTT/releases/latest/download/hitos.zip) |

| Módulo | Manifiesto (`module.json`) | Paquete (`.zip`) |
|---|---|---|
| Adventure Forge | `https://github.com/elfonochasis/foundryvtt_modulo_adventureforge/releases/latest/download/module.json` | [module.zip](https://github.com/elfonochasis/foundryvtt_modulo_adventureforge/releases/latest/download/module.zip) |

---

# Sistemas

## La Marca del Este

<p align="center"><img src="https://raw.githubusercontent.com/elfonochasis/foundryvtt_marcadeleste/main/docs/img/combat.png" alt="La Marca del Este: ficha de personaje, pestaña Combate" width="720"></p>

Sistema multivariante para los juegos de La Marca del Este. El Director elige el juego en los ajustes del mundo y cada uno queda aislado del resto (hojas, reglas y compendios). Solo se automatiza lo que aparece en los manuales, y cada automatismo se puede desactivar.

| Juego | Motor | En resumen |
|---|---|---|
| Aventuras en la Marca del Este (Caja Roja) | `osr` | CA descendente o ascendente, THAC0, 5 salvaciones, tiradas bajo característica |
| Crónicas de la Marca | `d20` | CA 10, bono de ataque, pruebas contra ND, categorías primarias y secundarias |
| Aventuras en la Marca Estelar | `estelar` | Ciencia ficción: salvaciones propias, mutaciones, poderes psiónicos, créditos |

- **Incluye:** asistente de creación de personajes, subida de nivel con rasgos automáticos, conjuros memorizables, herramientas del Director, diario del personaje y **47 compendios** (reglas básicas y suplementos: Tomo de magia, Manual de psiónica, Bestiario, Xorandor, clases como el Kenku o el Viajero de las estrellas y más de cien criaturas y PNJ de módulos).
- **Importadores:** personajes en JSON del generador de rpgutilities.com (con informe de lo que no se pudo trasladar) y escenas en lote, con el tamaño y la cuadrícula leídos del nombre del archivo.
- **Reglas opcionales de la Caja Verde:** experiencia opcional, cordura, lucha de masas, feudos, armas de asedio y tablas de críticos y pifias.
- **Manifiesto:**
  ```
  https://github.com/elfonochasis/foundryvtt_marcadeleste/releases/latest/download/system.json
  ```
- **Enlaces:** [Repositorio](https://github.com/elfonochasis/foundryvtt_marcadeleste) · [Documentación](https://github.com/elfonochasis/foundryvtt_marcadeleste#readme) · [Versiones](https://github.com/elfonochasis/foundryvtt_marcadeleste/releases) · [Incidencias](https://github.com/elfonochasis/foundryvtt_marcadeleste/issues)
- **Créditos:** proyecto de aficionados sin ánimo de lucro; no incluye los manuales.

---

## CdB Engine · Walküre · Peacemaker

<p align="center"><img src="https://raw.githubusercontent.com/elfonochasis/foundryvtt_walkure/main/docs/img/expediente.webp" alt="Walküre: hoja de personaje con estética de expediente militar" width="720"></p>

Sistema **no oficial** para jugar con el **CdB Engine**. Cada mundo elige su ambientación, y con ella cambian las habilidades disponibles, la creación de personajes, el aspecto de las hojas y los compendios visibles.

| Ambientación | En resumen |
|---|---|
| CdB Engine (genérico) | Fantasía, ciencia ficción o cualquier época de NT 1 a 10: razas, magia, psiónica y fe con maná, magia vanciana opcional |
| Walküre | La ucronía de la II Guerra Mundial y 2075, con el suplemento *Sturm und Drang*; hoja de expediente militar |
| Peacemaker | El Salvaje Oeste (1800-1899): procedencias, habilidades de época, fiabilidad de las armas; hoja de cartel de «Se busca» |

- **Incluye:** tiradas 2D6 + habilidad con grados de éxito y pifias, momentos de iniciativa y acciones de combate, heridas y fatiga, destino, humanidad y estrés, dones y maná, hojas de vehículo, retratos propios para PNJ y vehículos, importación de personajes en JSON y **45 compendios** para las tres ambientaciones (con los volúmenes de criaturas, el manual de equipo y vehículos, la magia vanciana, los objetos mágicos y el combate avanzado de CdB Engine).
- **Tipos de actor:** Personaje, PNJ y Vehículo.
- **Manifiesto:**
  ```
  https://github.com/elfonochasis/foundryvtt_walkure/releases/latest/download/system.json
  ```
- **Enlaces:** [Repositorio](https://github.com/elfonochasis/foundryvtt_walkure) · [Documentación](https://github.com/elfonochasis/foundryvtt_walkure#readme) · [Versiones](https://github.com/elfonochasis/foundryvtt_walkure/releases) · [Incidencias](https://github.com/elfonochasis/foundryvtt_walkure/issues)
- **Licencia:** código bajo MIT. Los textos de *CdB Engine* y *Peacemaker* van en los compendios bajo CC BY-SA 4.0; para *Walküre* hace falta el manual, porque los compendios solo traen resúmenes.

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
- **Incluye:** reglas propias automatizadas de cada juego (duelos, honor, infección, batalla naval, pánico, cordura…), **125 compendios** y la **Forja** para crear nuevas versiones del juego y exportarlas como módulo de Foundry.
- **Manifiesto:**
  ```
  https://github.com/elfonochasis/viejaescuela-foundryvtt/releases/latest/download/system.json
  ```
- **Enlaces:** [Repositorio](https://github.com/elfonochasis/viejaescuela-foundryvtt) · [Documentación](https://github.com/elfonochasis/viejaescuela-foundryvtt#readme) · [Versiones](https://github.com/elfonochasis/viejaescuela-foundryvtt/releases) · [Incidencias](https://github.com/elfonochasis/viejaescuela-foundryvtt/issues)
- **Licencia:** contenido de juego bajo Open Game License 1.0a y las licencias de cada juego.

---

## Dark Explorers TV

Sistema **no oficial** para *Dark Explorers TV* (DETV), el juego narrativo de terror paranormal de Jesús Muñoz / perversod20. Estética de expediente policial y cámara de visión nocturna, entre Phasmophobia y Expediente Warren. Juega con las reglas del manual por defecto; los extras se activan uno a uno.

- **Fichas:** investigador (PV como electrocardiograma, EM como medidor EMF), fantasma con fases y filtros de cámara, canal de YouVideo con suscriptores y diario de pruebas que deduce los entes compatibles, PNJ y testigos.
- **Para el productor:** las lecturas de los gadgets (EMF, temperatura, LEDs, voces, spiritbox…) quedan pendientes hasta que las activa; sala de control con PV y EM del grupo, susurros privados y dispositivos desplegados.
- **En la mesa:** caza interactiva con cuenta atrás, reloj REC, efectos sincronizados con sonido (con modo suave para la fotosensibilidad) y chat del directo con público simulado, el chat real de tu canal de **Twitch** o ambos.
- **Compendios (13):** manual de referencia y guía del productor, el caso «Canción de cuna», 6 arquetipos, 39 gadgets, 6 investigadores pregenerados, bestiario original y 30 entes al estilo Phasmophobia, tablas aleatorias y macros.
- **Manifiesto:**
  ```
  https://github.com/elfonochasis/foundryvtt_darkexplorers/releases/latest/download/system.json
  ```
- **Enlaces:** [Repositorio](https://github.com/elfonochasis/foundryvtt_darkexplorers) · [Documentación](https://github.com/elfonochasis/foundryvtt_darkexplorers#readme) · [Versiones](https://github.com/elfonochasis/foundryvtt_darkexplorers/releases) · [Incidencias](https://github.com/elfonochasis/foundryvtt_darkexplorers/issues)
- **Licencia:** *Dark Explorers TV* © Jesús Muñoz (perversod20), CC BY-NC-SA 4.0; la adaptación usa la misma licencia. *Phasmophobia* es una marca de Kinetic Games.

---

## Hermanos de Sangre

<p align="center"><img src="https://raw.githubusercontent.com/elfonochasis/foundryvtt_hermanosdesangre/main/docs/capturas/pj-expediente.webp" alt="Hermanos de Sangre: hoja de servicio y tarjetas de chat" width="720"></p>

Sistema para *Hermanos de Sangre* (The Hills Press), el juego de rol de operaciones especiales, y sus hacks. El DJ elige la ambientación del mundo y hojas, chat, diálogos y pausa cambian de identidad: la hoja de personaje del manual, neón de Kowloon o washi e irezumi.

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

## En la oscuridad

<p align="center"><img src="https://raw.githubusercontent.com/elfonochasis/foundryvtt_enlaoscuridad/main/docs/img/hoja-personaje.png" alt="En la oscuridad: hoja de personaje y tarjeta de tirada" width="720"></p>

Sistema para *En la oscuridad*, el juego de rol de ciencia ficción transhumanista de Kobayashi publicado por The Hills Press: fundas corporales, portales de origen extraterrestre y vestigios alienígenas. 2D6 + atributo ≥ 7 y solo tiran los jugadores. Hojas negras con la estética del manual. Solo se automatiza lo que aparece en el manual, y cada automatismo se puede desactivar.

- **Fichas:** personaje (CUERPO según la funda equipada, heridas normales y temporales, estrés y agotamiento, especialidades, talentos, experiencia y psiónica), PNJ, vehículo (Apéndice 2) y nave (combate espacial con la IAR).
- **En la mesa:** diálogo de tirada con especialidad, arma y definición de desafíos; resultados simples o de combate (10+ / 7-9 / 6-); repetir los 1 y *¡Maldito suertudo!* desde el chat; estrés, relajación, curación y psiónica; ataques de PNJ sin dados a los que los jugadores reaccionan y el Director aplica la consecuencia con un clic.
- **Para el Director:** panel con el estado del grupo y de los PNJ de la escena, peticiones de tirada, fin de combate, nuevo día y fin de partida con reparto de PE, tablas y PNJ rápidos; iniciativa sin tirada, estados y derrotados automáticos.
- **Compendios (13):** orígenes, formaciones, talentos, fundas, mejoras, equipo y armas, poderes psiónicos, armamento de vehículos, bestiario (antagonistas, PNJ de *Centinela*, vehículos y naves), tablas aleatorias, el manual completo con referencia rápida y hoja de campaña, la aventura *Centinela* y sus escenas.
- **Manifiesto:**
  ```
  https://github.com/elfonochasis/foundryvtt_enlaoscuridad/releases/latest/download/system.json
  ```
- **Enlaces:** [Repositorio](https://github.com/elfonochasis/foundryvtt_enlaoscuridad) · [Documentación](https://github.com/elfonochasis/foundryvtt_enlaoscuridad#readme) · [Versiones](https://github.com/elfonochasis/foundryvtt_enlaoscuridad/releases) · [Incidencias](https://github.com/elfonochasis/foundryvtt_enlaoscuridad/issues)
- **Licencia:** *En la oscuridad* © 2019 The Hills Press (*Into the Dark* © 2018 Livres de l'Ours). Iconos de game-icons.net (CC BY 3.0).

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

# Módulos

## Adventure Forge · Forja de Aventuras

Módulo **agnóstico al sistema** y modular: cada parte se activa o desactiva por separado, y lo desactivado no carga nada. Trae adaptadores para D&D 5e, Pathfinder 2e, La Marca del Este, Vieja Escuela e Hitos, que leen el dinero, los precios, la XP y las tiradas nativas de cada sistema; con cualquier otro funciona mediante el adaptador genérico.

- **Misiones:** páginas de diario con permisos por misión, objetivos con contador y disparadores automáticos, cadenas, ramas con varios desenlaces, plazos, recompensas, marcadores sobre quien la encarga, rastreador y tablón de anuncios.
- **Tiendas y economía:** carrito, trueque, servicios, encargos, regateo, precios según reputación y eventos, horario y reabastecimiento automático.
- **Contenedores y botín:** cerraduras, trampas, mímicos, objetos ocultos, cadáveres saqueables, alijo del grupo y reparto (incluido necesidad/codicia).
- **Tablas:** constructor visual, condiciones, simulador y presupuesto de botín.
- **Extras:** facciones, relaciones con PNJ, rumores, banco, fabricación, viajes, actividades entre aventuras, comercio entre jugadores, logros y resumen de sesión.
- **Para desarrolladores:** API pública, hooks cancelables, adaptadores propios, temas visuales y plantillas sustituibles.
- **Requisitos:** hace falta un GM conectado, porque es quien valida las acciones de los jugadores.
- **Manifiesto:**
  ```
  https://github.com/elfonochasis/foundryvtt_modulo_adventureforge/releases/latest/download/module.json
  ```
- **Enlaces:** [Repositorio](https://github.com/elfonochasis/foundryvtt_modulo_adventureforge) · [Documentación](https://github.com/elfonochasis/foundryvtt_modulo_adventureforge#readme) · [Versiones](https://github.com/elfonochasis/foundryvtt_modulo_adventureforge/releases) · [Incidencias](https://github.com/elfonochasis/foundryvtt_modulo_adventureforge/issues)

---

## Soporte y comunidad

Cada sistema y módulo trae dentro de Foundry un apartado **Soporte y otros sistemas** (en *Configurar ajustes* y en la pestaña de ajustes de la barra lateral). Desde ahí se puede abrir una incidencia en su repositorio con las versiones ya rellenadas o escribir a [elfonochasis@gmail.com](mailto:elfonochasis@gmail.com).

Dudas y comentarios también en el [servidor de Discord de Foundry VTT en español](https://discord.com/invite/BpAn2DE3cq).

## Aviso

Son proyectos de aficionado, sin ánimo de lucro. Los nombres de los juegos, sus ambientaciones y logotipos pertenecen a sus autores y editoriales; para jugar necesitarás los manuales correspondientes.
