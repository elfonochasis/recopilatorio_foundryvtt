[![ko-fi](https://ko-fi.com/img/githubbutton_sm.svg)](https://ko-fi.com/B0B83H7BQ)

<div align="center">

# Recopilatorio de sistemas y módulos para Foundry VTT

Sistemas de juego y módulos en español para [Foundry Virtual Tabletop](https://foundryvtt.com), hechos por [elfonochasis](https://github.com/elfonochasis).

[![Paquetes](https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fraw.githubusercontent.com%2Felfonochasis%2Frecopilatorio_foundryvtt%2Fmain%2Fcatalogo.json&query=%24.paquetes.length&label=paquetes&color=2b6cb0)](#catálogo) ![Foundry v13 y v14](https://img.shields.io/badge/Foundry-v13%20·%20v14-ff6400) [![Discord](https://img.shields.io/badge/Discord-Foundry%20en%20español-5865F2?logo=discord&logoColor=white)](https://discord.com/invite/BpAn2DE3cq)

**[Catálogo](#catálogo)** · **[Cómo instalar](#cómo-instalar)** · **[Manifiestos](#manifiestos-y-descargas)** · **[Soporte](#soporte-y-comunidad)** · **[Apoya el proyecto](#apoya-el-proyecto)**

</div>

Cada paquete se publica en GitHub Releases: lo instalas una vez con su manifiesto y Foundry te avisa de cada versión nueva. Las versiones, la compatibilidad y las descargas de este README se leen de cada repositorio, así que siempre están al día.

## Catálogo

### Sistemas

<table>
<tr>
<td width="33%" valign="top">
<a href="#la-marca-del-este"><img src="docs/portadas/marca-del-este.webp" alt="La Marca del Este"></a>
<b><a href="#la-marca-del-este">La Marca del Este</a></b><br>
<sub>Caja Roja, Crónicas y Marca Estelar en un solo sistema</sub><br>
<img src="https://img.shields.io/github/v/release/elfonochasis/foundryvtt_marcadeleste?label=&color=2b6cb0" alt="versión"> <img src="https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fraw.githubusercontent.com%2Felfonochasis%2Ffoundryvtt_marcadeleste%2Fmain%2Fsystem.json&query=%24.compatibility.verified&label=Foundry&prefix=v&color=ff6400" alt="Foundry"> <img src="https://img.shields.io/github/downloads/elfonochasis/foundryvtt_marcadeleste/total?label=&color=4c9a2a&logo=github" alt="descargas"><br>
<sub>Idiomas: es · <b>Sistema oficial</b></sub>
</td>
<td width="33%" valign="top">
<a href="#cdb-engine--walküre--peacemaker"><img src="docs/portadas/cdb-engine.webp" alt="CdB Engine · Walküre · Peacemaker"></a>
<b><a href="#cdb-engine--walküre--peacemaker">CdB Engine · Walküre · Peacemaker</a></b><br>
<sub>Motor 2D6 con fantasía, la Walküre de 1945 y el Salvaje Oeste</sub><br>
<img src="https://img.shields.io/github/v/release/elfonochasis/foundryvtt_walkure?label=&color=2b6cb0" alt="versión"> <img src="https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fraw.githubusercontent.com%2Felfonochasis%2Ffoundryvtt_walkure%2Fmain%2Fsystem.json&query=%24.compatibility.verified&label=Foundry&prefix=v&color=ff6400" alt="Foundry"> <img src="https://img.shields.io/github/downloads/elfonochasis/foundryvtt_walkure/total?label=&color=4c9a2a&logo=github" alt="descargas"><br>
<sub>Idiomas: es · <b>Sistema oficial</b></sub>
</td>
<td width="33%" valign="top">
<a href="#hardboiled"><img src="docs/portadas/hardboiled.webp" alt="Hardboiled"></a>
<b><a href="#hardboiled">Hardboiled</a></b><br>
<sub>Detectives noir de los años 30 con D100</sub><br>
<img src="https://img.shields.io/github/v/release/elfonochasis/foundryvtt_hardboiled?label=&color=2b6cb0" alt="versión"> <img src="https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fraw.githubusercontent.com%2Felfonochasis%2Ffoundryvtt_hardboiled%2Fmain%2Fsystem.json&query=%24.compatibility.verified&label=Foundry&prefix=v&color=ff6400" alt="Foundry"> <img src="https://img.shields.io/github/downloads/elfonochasis/foundryvtt_hardboiled/total?label=&color=4c9a2a&logo=github" alt="descargas"><br>
<sub>Idiomas: es · en · <b>Sistema oficial</b></sub>
</td>
</tr>
<tr>
<td width="33%" valign="top">
<a href="#vieja-escuela"><img src="docs/portadas/vieja-escuela.webp" alt="Vieja Escuela"></a>
<b><a href="#vieja-escuela">Vieja Escuela</a></b><br>
<sub>Vieja Escuela y sus trece juegos hermanos</sub><br>
<img src="https://img.shields.io/github/v/release/elfonochasis/viejaescuela-foundryvtt?label=&color=2b6cb0" alt="versión"> <img src="https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fraw.githubusercontent.com%2Felfonochasis%2Fviejaescuela-foundryvtt%2Fmain%2Fsystem.json&query=%24.compatibility.verified&label=Foundry&prefix=v&color=ff6400" alt="Foundry"> <img src="https://img.shields.io/github/downloads/elfonochasis/viejaescuela-foundryvtt/total?label=&color=4c9a2a&logo=github" alt="descargas"><br>
<sub>Idiomas: es</sub>
</td>
<td width="33%" valign="top">
<a href="#dark-explorers-tv"><img src="docs/portadas/dark-explorers.webp" alt="Dark Explorers TV"></a>
<b><a href="#dark-explorers-tv">Dark Explorers TV</a></b><br>
<sub>Cazafantasmas en directo, con el chat de Twitch</sub><br>
<img src="https://img.shields.io/github/v/release/elfonochasis/foundryvtt_darkexplorers?label=&color=2b6cb0" alt="versión"> <img src="https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fraw.githubusercontent.com%2Felfonochasis%2Ffoundryvtt_darkexplorers%2Fmain%2Fsystem.json&query=%24.compatibility.verified&label=Foundry&prefix=v&color=ff6400" alt="Foundry"> <img src="https://img.shields.io/github/downloads/elfonochasis/foundryvtt_darkexplorers/total?label=&color=4c9a2a&logo=github" alt="descargas"><br>
<sub>Idiomas: es</sub>
</td>
<td width="33%" valign="top">
<a href="#hermanos-de-sangre"><img src="docs/portadas/hermanos-de-sangre.webp" alt="Hermanos de Sangre"></a>
<b><a href="#hermanos-de-sangre">Hermanos de Sangre</a></b><br>
<sub>Operaciones especiales y sus hacks de acción</sub><br>
<img src="https://img.shields.io/github/v/release/elfonochasis/foundryvtt_hermanosdesangre?label=&color=2b6cb0" alt="versión"> <img src="https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fraw.githubusercontent.com%2Felfonochasis%2Ffoundryvtt_hermanosdesangre%2Fmain%2Fsystem.json&query=%24.compatibility.verified&label=Foundry&prefix=v&color=ff6400" alt="Foundry"> <img src="https://img.shields.io/github/downloads/elfonochasis/foundryvtt_hermanosdesangre/total?label=&color=4c9a2a&logo=github" alt="descargas"><br>
<sub>Idiomas: es</sub>
</td>
</tr>
<tr>
<td width="33%" valign="top">
<a href="#en-la-oscuridad"><img src="docs/portadas/enlaoscuridad.webp" alt="En la oscuridad"></a>
<b><a href="#en-la-oscuridad">En la oscuridad</a></b><br>
<sub>Ciencia ficción transhumanista con fundas corporales</sub><br>
<img src="https://img.shields.io/github/v/release/elfonochasis/foundryvtt_enlaoscuridad?label=&color=2b6cb0" alt="versión"> <img src="https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fraw.githubusercontent.com%2Felfonochasis%2Ffoundryvtt_enlaoscuridad%2Fmain%2Fsystem.json&query=%24.compatibility.verified&label=Foundry&prefix=v&color=ff6400" alt="Foundry"> <img src="https://img.shields.io/github/downloads/elfonochasis/foundryvtt_enlaoscuridad/total?label=&color=4c9a2a&logo=github" alt="descargas"><br>
<sub>Idiomas: es · en</sub>
</td>
<td width="33%" valign="top">
<a href="#hitos"><img src="docs/portadas/hitos.webp" alt="Hitos"></a>
<b><a href="#hitos">Hitos</a></b><br>
<sub>Los ocho juegos de Hitos, cada uno con su aspecto</sub><br>
<img src="https://img.shields.io/github/v/release/elfonochasis/Sistema-Hitos-Foundry-VTT?label=&color=2b6cb0" alt="versión"> <img src="https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fraw.githubusercontent.com%2Felfonochasis%2FSistema-Hitos-Foundry-VTT%2Fmain%2Fsystem.json&query=%24.compatibility.verified&label=Foundry&prefix=v&color=ff6400" alt="Foundry"> <img src="https://img.shields.io/github/downloads/elfonochasis/Sistema-Hitos-Foundry-VTT/total?label=&color=4c9a2a&logo=github" alt="descargas"><br>
<sub>Idiomas: es · en · fr · ca</sub>
</td>
<td width="33%" valign="top">
<a href="#gaslands-repostado"><img src="docs/portadas/gaslands.webp" alt="Gaslands: Repostado"></a>
<b><a href="#gaslands-repostado">Gaslands: Repostado</a></b><br>
<sub>Coches armados en un páramo postapocalíptico</sub><br>
<img src="https://img.shields.io/github/v/release/elfonochasis/foundryvtt_gaslands?label=&color=2b6cb0" alt="versión"> <img src="https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fraw.githubusercontent.com%2Felfonochasis%2Ffoundryvtt_gaslands%2Fmain%2Fsystem.json&query=%24.compatibility.verified&label=Foundry&prefix=v&color=ff6400" alt="Foundry"> <img src="https://img.shields.io/github/downloads/elfonochasis/foundryvtt_gaslands/total?label=&color=4c9a2a&logo=github" alt="descargas"><br>
<sub>Idiomas: es · en</sub>
</td>
</tr>
<tr>
<td width="33%" valign="top">
<a href="#fox-one-air-combat-wargame"><img src="docs/portadas/fox-one.webp" alt="Fox One: Air Combat Wargame"></a>
<b><a href="#fox-one-air-combat-wargame">Fox One: Air Combat Wargame</a></b><br>
<sub>Combate aéreo moderno: PvE, PvP y campaña</sub><br>
<img src="https://img.shields.io/github/v/release/elfonochasis/foundryvtt_foxone?label=&color=2b6cb0" alt="versión"> <img src="https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fraw.githubusercontent.com%2Felfonochasis%2Ffoundryvtt_foxone%2Fmain%2Fsystem.json&query=%24.compatibility.verified&label=Foundry&prefix=v&color=ff6400" alt="Foundry"> <img src="https://img.shields.io/github/downloads/elfonochasis/foundryvtt_foxone/total?label=&color=4c9a2a&logo=github" alt="descargas"><br>
<sub>Idiomas: es · en</sub>
</td>
<td width="33%" valign="top">
<a href="#swd6-redux"><img src="docs/portadas/swd6redux.webp" alt="SWD6 Redux"></a>
<b><a href="#swd6-redux">SWD6 Redux</a></b><br>
<sub>El D6 de la galaxia lejana, con dado salvaje</sub><br>
<img src="https://img.shields.io/github/v/release/elfonochasis/foundryvtt_swd6redux?label=&color=2b6cb0" alt="versión"> <img src="https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fraw.githubusercontent.com%2Felfonochasis%2Ffoundryvtt_swd6redux%2Fmain%2Fsystem.json&query=%24.compatibility.verified&label=Foundry&prefix=v&color=ff6400" alt="Foundry"> <img src="https://img.shields.io/github/downloads/elfonochasis/foundryvtt_swd6redux/total?label=&color=4c9a2a&logo=github" alt="descargas"><br>
<sub>Idiomas: es · en</sub>
</td>
<td width="33%" valign="top">
<a href="#blacksad"><img src="docs/portadas/blacksad.webp" alt="Blacksad"></a>
<b><a href="#blacksad">Blacksad</a></b><br>
<sub>Género negro con animales, en una página de cómic</sub><br>
<img src="https://img.shields.io/github/v/release/elfonochasis/foundryvtt_blacksad?label=&color=2b6cb0" alt="versión"> <img src="https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fraw.githubusercontent.com%2Felfonochasis%2Ffoundryvtt_blacksad%2Fmain%2Fsystem.json&query=%24.compatibility.verified&label=Foundry&prefix=v&color=ff6400" alt="Foundry"> <img src="https://img.shields.io/github/downloads/elfonochasis/foundryvtt_blacksad/total?label=&color=4c9a2a&logo=github" alt="descargas"><br>
<sub>Idiomas: es</sub>
</td>
</tr>
<tr>
<td width="33%" valign="top">
<a href="#frostgrave-y-stargrave"><img src="docs/portadas/frostgrave.webp" alt="Frostgrave y Stargrave"></a>
<b><a href="#frostgrave-y-stargrave">Frostgrave y Stargrave</a></b><br>
<sub>Bandas de magos y tripulaciones espaciales</sub><br>
<img src="https://img.shields.io/github/v/release/elfonochasis/foundryvtt_frostgrave?label=&color=2b6cb0" alt="versión"> <img src="https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fraw.githubusercontent.com%2Felfonochasis%2Ffoundryvtt_frostgrave%2Fmain%2Fsystem.json&query=%24.compatibility.verified&label=Foundry&prefix=v&color=ff6400" alt="Foundry"> <img src="https://img.shields.io/github/downloads/elfonochasis/foundryvtt_frostgrave/total?label=&color=4c9a2a&logo=github" alt="descargas"><br>
<sub>Idiomas: es · en</sub>
</td>
<td width="33%" valign="top">
<a href="#peregrinos-de-la-ruina"><img src="docs/portadas/peregrinosruina.webp" alt="Peregrinos de la Ruina"></a>
<b><a href="#peregrinos-de-la-ruina">Peregrinos de la Ruina</a></b><br>
<sub>Terror medieval con el Panic Engine</sub><br>
<img src="https://img.shields.io/github/v/release/elfonochasis/foundryvtt_peregrinosruina?label=&color=2b6cb0" alt="versión"> <img src="https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fraw.githubusercontent.com%2Felfonochasis%2Ffoundryvtt_peregrinosruina%2Fmain%2Fsystem.json&query=%24.compatibility.verified&label=Foundry&prefix=v&color=ff6400" alt="Foundry"> <img src="https://img.shields.io/github/downloads/elfonochasis/foundryvtt_peregrinosruina/total?label=&color=4c9a2a&logo=github" alt="descargas"><br>
<sub>Idiomas: es</sub>
</td>
<td width="33%" valign="top">
<a href="#helvéczia"><img src="docs/portadas/helveczia.webp" alt="Helvéczia"></a>
<b><a href="#helvéczia">Helvéczia</a></b><br>
<sub>Fantasía picaresca del siglo XVII</sub><br>
<img src="https://img.shields.io/github/v/release/elfonochasis/foundryvtt_helveczia?label=&color=2b6cb0" alt="versión"> <img src="https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fraw.githubusercontent.com%2Felfonochasis%2Ffoundryvtt_helveczia%2Fmain%2Fsystem.json&query=%24.compatibility.verified&label=Foundry&prefix=v&color=ff6400" alt="Foundry"> <img src="https://img.shields.io/github/downloads/elfonochasis/foundryvtt_helveczia/total?label=&color=4c9a2a&logo=github" alt="descargas"><br>
<sub>Idiomas: es</sub>
</td>
</tr>
<tr>
<td width="33%" valign="top">
<a href="#cthulhu-bay"><img src="docs/portadas/cthulhubay.webp" alt="Cthulhu Bay"></a>
<b><a href="#cthulhu-bay">Cthulhu Bay</a></b><br>
<sub>Terror lovecraftiano en los años veinte</sub><br>
<img src="https://img.shields.io/github/v/release/elfonochasis/foundryvtt_cthulhubay?label=&color=2b6cb0" alt="versión"> <img src="https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fraw.githubusercontent.com%2Felfonochasis%2Ffoundryvtt_cthulhubay%2Fmain%2Fsystem.json&query=%24.compatibility.verified&label=Foundry&prefix=v&color=ff6400" alt="Foundry"> <img src="https://img.shields.io/github/downloads/elfonochasis/foundryvtt_cthulhubay/total?label=&color=4c9a2a&logo=github" alt="descargas"><br>
<sub>Idiomas: es</sub>
</td>
<td width="33%" valign="top">
<a href="#vileborn"><img src="docs/portadas/vileborn.webp" alt="Vileborn"></a>
<b><a href="#vileborn">Vileborn</a></b><br>
<sub>Fantasía oscura con dado oscuro y herencias</sub><br>
<img src="https://img.shields.io/github/v/release/elfonochasis/foundryvtt_vileborn?label=&color=2b6cb0" alt="versión"> <img src="https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fraw.githubusercontent.com%2Felfonochasis%2Ffoundryvtt_vileborn%2Fmain%2Fsystem.json&query=%24.compatibility.verified&label=Foundry&prefix=v&color=ff6400" alt="Foundry"> <img src="https://img.shields.io/github/downloads/elfonochasis/foundryvtt_vileborn/total?label=&color=4c9a2a&logo=github" alt="descargas"><br>
<sub>Idiomas: es</sub>
</td>
<td width="33%" valign="top">
<a href="#fanhunter"><img src="docs/portadas/fanhunter.webp" alt="Fanhunter"></a>
<b><a href="#fanhunter">Fanhunter</a></b><br>
<sub>Epicodecadencia en una página de tebeo</sub><br>
<img src="https://img.shields.io/github/v/release/elfonochasis/foundryvtt_fanhunter?label=&color=2b6cb0" alt="versión"> <img src="https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fraw.githubusercontent.com%2Felfonochasis%2Ffoundryvtt_fanhunter%2Fmain%2Fsystem.json&query=%24.compatibility.verified&label=Foundry&prefix=v&color=ff6400" alt="Foundry"> <img src="https://img.shields.io/github/downloads/elfonochasis/foundryvtt_fanhunter/total?label=&color=4c9a2a&logo=github" alt="descargas"><br>
<sub>Idiomas: es</sub>
</td>
</tr>
<tr>
<td width="33%" valign="top">
<a href="#por-las-tierras-hundidas"><img src="docs/portadas/porlastierrashundidas.webp" alt="Por las Tierras Hundidas"></a>
<b><a href="#por-las-tierras-hundidas">Por las Tierras Hundidas</a></b><br>
<sub>Espada y brujería en una ciudad que se hunde</sub><br>
<img src="https://img.shields.io/github/v/release/elfonochasis/foundryvtt_porlastierrashundidas?label=&color=2b6cb0" alt="versión"> <img src="https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fraw.githubusercontent.com%2Felfonochasis%2Ffoundryvtt_porlastierrashundidas%2Fmain%2Fsystem.json&query=%24.compatibility.verified&label=Foundry&prefix=v&color=ff6400" alt="Foundry"> <img src="https://img.shields.io/github/downloads/elfonochasis/foundryvtt_porlastierrashundidas/total?label=&color=4c9a2a&logo=github" alt="descargas"><br>
<sub>Idiomas: es · en</sub>
</td>
<td width="33%" valign="top">
<a href="#war-stories"><img src="docs/portadas/warstories.webp" alt="War Stories"></a>
<b><a href="#war-stories">War Stories</a></b><br>
<sub>Segunda Guerra Mundial, a pie y en carro</sub><br>
<img src="https://img.shields.io/github/v/release/elfonochasis/foundryvtt_warstories?label=&color=2b6cb0" alt="versión"> <img src="https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fraw.githubusercontent.com%2Felfonochasis%2Ffoundryvtt_warstories%2Fmain%2Fsystem.json&query=%24.compatibility.verified&label=Foundry&prefix=v&color=ff6400" alt="Foundry"> <img src="https://img.shields.io/github/downloads/elfonochasis/foundryvtt_warstories/total?label=&color=4c9a2a&logo=github" alt="descargas"><br>
<sub>Idiomas: es · en</sub>
</td>
<td width="33%" valign="top">
<a href="#runecairn"><img src="docs/portadas/runecairn.webp" alt="Runecairn"></a>
<b><a href="#runecairn">Runecairn</a></b><br>
<sub>Fantasía nórdica entre hogueras y túmulos</sub><br>
<img src="https://img.shields.io/github/v/release/elfonochasis/foundryvtt_runecairn?label=&color=2b6cb0" alt="versión"> <img src="https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fraw.githubusercontent.com%2Felfonochasis%2Ffoundryvtt_runecairn%2Fmain%2Fsystem.json&query=%24.compatibility.verified&label=Foundry&prefix=v&color=ff6400" alt="Foundry"> <img src="https://img.shields.io/github/downloads/elfonochasis/foundryvtt_runecairn/total?label=&color=4c9a2a&logo=github" alt="descargas"><br>
<sub>Idiomas: es · en</sub>
</td>
</tr>
<tr>
<td width="33%" valign="top">
<a href="#power-rangers-rpg"><img src="docs/portadas/powerrangersrpg.webp" alt="Power Rangers RPG"></a>
<b><a href="#power-rangers-rpg">Power Rangers RPG</a></b><br>
<sub>Transformación, zords y monstruos que crecen</sub><br>
<img src="https://img.shields.io/github/v/release/elfonochasis/foundryvtt_powerrangersrpg?label=&color=2b6cb0" alt="versión"> <img src="https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fraw.githubusercontent.com%2Felfonochasis%2Ffoundryvtt_powerrangersrpg%2Fmain%2Fsystem.json&query=%24.compatibility.verified&label=Foundry&prefix=v&color=ff6400" alt="Foundry"> <img src="https://img.shields.io/github/downloads/elfonochasis/foundryvtt_powerrangersrpg/total?label=&color=4c9a2a&logo=github" alt="descargas"><br>
<sub>Idiomas: es</sub>
</td>
<td width="33%" valign="top">
<a href="#dungeons--kittens"><img src="docs/portadas/dungeonandkittens.webp" alt="Dungeons & Kittens"></a>
<b><a href="#dungeons--kittens">Dungeons & Kittens</a></b><br>
<sub>Gatitos desterrados por el Reino de los Gatos</sub><br>
<img src="https://img.shields.io/github/v/release/elfonochasis/foundryvtt_dungeonandkittens?label=&color=2b6cb0" alt="versión"> <img src="https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fraw.githubusercontent.com%2Felfonochasis%2Ffoundryvtt_dungeonandkittens%2Fmain%2Fsystem.json&query=%24.compatibility.verified&label=Foundry&prefix=v&color=ff6400" alt="Foundry"> <img src="https://img.shields.io/github/downloads/elfonochasis/foundryvtt_dungeonandkittens/total?label=&color=4c9a2a&logo=github" alt="descargas"><br>
<sub>Idiomas: es</sub>
</td>
<td width="33%" valign="top">
<a href="#far-west"><img src="docs/portadas/farwest.webp" alt="Far West"></a>
<b><a href="#far-west">Far West</a></b><br>
<sub>Wuxia y western a punta de revólver</sub><br>
<img src="https://img.shields.io/github/v/release/elfonochasis/foundryvtt_farwest?label=&color=2b6cb0" alt="versión"> <img src="https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fraw.githubusercontent.com%2Felfonochasis%2Ffoundryvtt_farwest%2Fmain%2Fsystem.json&query=%24.compatibility.verified&label=Foundry&prefix=v&color=ff6400" alt="Foundry"> <img src="https://img.shields.io/github/downloads/elfonochasis/foundryvtt_farwest/total?label=&color=4c9a2a&logo=github" alt="descargas"><br>
<sub>Idiomas: es · en</sub>
</td>
</tr>
<tr>
<td width="33%" valign="top">
<a href="#punkapocalyptic"><img src="docs/portadas/punkapocalypticrpg.webp" alt="Punkapocalyptic"></a>
<b><a href="#punkapocalyptic">Punkapocalyptic</a></b><br>
<sub>Punkis, mutantes y chatarra en el yermo</sub><br>
<img src="https://img.shields.io/github/v/release/elfonochasis/foundryvtt_punkapocalypticrpg?label=&color=2b6cb0" alt="versión"> <img src="https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fraw.githubusercontent.com%2Felfonochasis%2Ffoundryvtt_punkapocalypticrpg%2Fmain%2Fsystem.json&query=%24.compatibility.verified&label=Foundry&prefix=v&color=ff6400" alt="Foundry"> <img src="https://img.shields.io/github/downloads/elfonochasis/foundryvtt_punkapocalypticrpg/total?label=&color=4c9a2a&logo=github" alt="descargas"><br>
<sub>Idiomas: es</sub>
</td>
<td width="33%" valign="top">
<a href="#thousand-suns"><img src="docs/portadas/thousandsuns.webp" alt="Thousand Suns"></a>
<b><a href="#thousand-suns">Thousand Suns</a></b><br>
<sub>Ciencia ficción imperial bajo mil soles</sub><br>
<img src="https://img.shields.io/github/v/release/elfonochasis/foundryvtt_thousandsuns?label=&color=2b6cb0" alt="versión"> <img src="https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fraw.githubusercontent.com%2Felfonochasis%2Ffoundryvtt_thousandsuns%2Fmain%2Fsystem.json&query=%24.compatibility.verified&label=Foundry&prefix=v&color=ff6400" alt="Foundry"> <img src="https://img.shields.io/github/downloads/elfonochasis/foundryvtt_thousandsuns/total?label=&color=4c9a2a&logo=github" alt="descargas"><br>
<sub>Idiomas: es</sub>
</td>
<td width="33%" valign="top">
<a href="#assassins-creed"><img src="docs/portadas/assasinscreed.webp" alt="Assassin's Creed"></a>
<b><a href="#assassins-creed">Assassin's Creed</a></b><br>
<sub>Recuerdos ajenos, sincronía y efecto sangrado</sub><br>
<img src="https://img.shields.io/github/v/release/elfonochasis/foundryvtt_assasinscreed?label=&color=2b6cb0" alt="versión"> <img src="https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fraw.githubusercontent.com%2Felfonochasis%2Ffoundryvtt_assasinscreed%2Fmain%2Fsystem.json&query=%24.compatibility.verified&label=Foundry&prefix=v&color=ff6400" alt="Foundry"> <img src="https://img.shields.io/github/downloads/elfonochasis/foundryvtt_assasinscreed/total?label=&color=4c9a2a&logo=github" alt="descargas"><br>
<sub>Idiomas: es</sub>
</td>
</tr>
<tr>
<td width="33%" valign="top">
<a href="#broken-tales"><img src="docs/portadas/brokentales.webp" alt="Broken Tales"></a>
<b><a href="#broken-tales">Broken Tales</a></b><br>
<sub>Villanos de cuento al servicio de la Orden</sub><br>
<img src="https://img.shields.io/github/v/release/elfonochasis/foundryvtt_brokentales?label=&color=2b6cb0" alt="versión"> <img src="https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fraw.githubusercontent.com%2Felfonochasis%2Ffoundryvtt_brokentales%2Fmain%2Fsystem.json&query=%24.compatibility.verified&label=Foundry&prefix=v&color=ff6400" alt="Foundry"> <img src="https://img.shields.io/github/downloads/elfonochasis/foundryvtt_brokentales/total?label=&color=4c9a2a&logo=github" alt="descargas"><br>
<sub>Idiomas: es · en</sub>
</td>
<td width="33%" valign="top">
<a href="#the-troubleshooters"><img src="docs/portadas/thetroubleshooters.webp" alt="The Troubleshooters"></a>
<b><a href="#the-troubleshooters">The Troubleshooters</a></b><br>
<sub>Aventuras de tebeo francobelga con pasaporte</sub><br>
<img src="https://img.shields.io/github/v/release/elfonochasis/foundryvtt_thetroubleshooters?label=&color=2b6cb0" alt="versión"> <img src="https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fraw.githubusercontent.com%2Felfonochasis%2Ffoundryvtt_thetroubleshooters%2Fmain%2Fsystem.json&query=%24.compatibility.verified&label=Foundry&prefix=v&color=ff6400" alt="Foundry"> <img src="https://img.shields.io/github/downloads/elfonochasis/foundryvtt_thetroubleshooters/total?label=&color=4c9a2a&logo=github" alt="descargas"><br>
<sub>Idiomas: es</sub>
</td>
<td width="33%" valign="top">
<a href="#raven"><img src="docs/portadas/raven.webp" alt="Raven"></a>
<b><a href="#raven">Raven</a></b><br>
<sub>Terror gótico inspirado en Poe, entre cuervos y niebla</sub><br>
<img src="https://img.shields.io/github/v/release/elfonochasis/foundryvtt_raven?label=&color=2b6cb0" alt="versión"> <img src="https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fraw.githubusercontent.com%2Felfonochasis%2Ffoundryvtt_raven%2Fmain%2Fsystem.json&query=%24.compatibility.verified&label=Foundry&prefix=v&color=ff6400" alt="Foundry"> <img src="https://img.shields.io/github/downloads/elfonochasis/foundryvtt_raven/total?label=&color=4c9a2a&logo=github" alt="descargas"><br>
<sub>Idiomas: es</sub>
</td>
</tr>
</table>

### Módulos

<table>
<tr>
<td width="40%" valign="top"><a href="#adventure-forge--forja-de-aventuras"><img src="docs/portadas/adventure-forge.webp" alt="Adventure Forge · Forja de Aventuras"></a></td>
<td valign="top">
<b><a href="#adventure-forge--forja-de-aventuras">Adventure Forge · Forja de Aventuras</a></b><br>
<sub>Misiones, tiendas, mundo vivo y reinos para cualquier sistema</sub><br><br>
Lo que rodea a la aventura en cualquier sistema: misiones, tiendas, cofres y botín, facciones, economía, calendarios, artesanía, exploración con niebla de guerra y reinos al estilo 4X con ciudades, corte y ejércitos. Con adaptadores para D&D 5e, Pathfinder 2e, La Marca del Este, Vieja Escuela e Hitos.<br><br>
<img src="https://img.shields.io/github/v/release/elfonochasis/foundryvtt_modulo_adventureforge?label=&color=2b6cb0" alt="versión"> <img src="https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fraw.githubusercontent.com%2Felfonochasis%2Ffoundryvtt_modulo_adventureforge%2Fmain%2Fmodule.json&query=%24.compatibility.verified&label=Foundry&prefix=v&color=ff6400" alt="Foundry"> <img src="https://img.shields.io/github/downloads/elfonochasis/foundryvtt_modulo_adventureforge/total?label=&color=4c9a2a&logo=github" alt="descargas"><br>
<sub>Idiomas: es · en</sub>
</td>
</tr>
</table>

## Cómo instalar

| | Sistemas | Módulos |
|---|---|---|
| **1** | En Foundry, **Configuración → Sistemas de juego → Instalar sistema**. | En Foundry, **Configuración → Módulos complementarios → Instalar módulo**. |
| **2** | Pega la **URL del manifiesto** y pulsa **Instalar**. | Pega la **URL del manifiesto** y pulsa **Instalar**. |
| **3** | Crea un mundo con ese sistema. | Actívalo en el mundo desde **Gestionar módulos**. |

Las URL están en la tabla de abajo y en la ficha de cada paquete. Para instalar a mano, descarga el `.zip` y descomprímelo en `Data/systems/<ID>/` si es un sistema (por ejemplo, `Data/systems/hitos/system.json`) o en `Data/modules/<ID>/` si es un módulo (por ejemplo, `Data/modules/adventure-forge/module.json`).

## Manifiestos y descargas

Copia el enlace del manifiesto (clic derecho → *Copiar dirección del enlace*) y pégalo en Foundry. En la ficha de cada paquete está también en un bloque con botón de copiar.

| Sistema | ID | Manifiesto | Descarga |
|---|---|---|---|
| [La Marca del Este](#la-marca-del-este) | `marca-del-este` | [system.json](https://github.com/elfonochasis/foundryvtt_marcadeleste/releases/latest/download/system.json) | [marca-del-este.zip](https://github.com/elfonochasis/foundryvtt_marcadeleste/releases/latest/download/marca-del-este.zip) |
| [CdB Engine · Walküre · Peacemaker](#cdb-engine--walküre--peacemaker) | `cdb-engine` | [system.json](https://github.com/elfonochasis/foundryvtt_walkure/releases/latest/download/system.json) | [cdb-engine.zip](https://github.com/elfonochasis/foundryvtt_walkure/releases/latest/download/cdb-engine.zip) |
| [Hardboiled](#hardboiled) | `hardboiled` | [system.json](https://github.com/elfonochasis/foundryvtt_hardboiled/releases/latest/download/system.json) | [hardboiled.zip](https://github.com/elfonochasis/foundryvtt_hardboiled/releases/latest/download/hardboiled.zip) |
| [Vieja Escuela](#vieja-escuela) | `vieja-escuela-ve` | [system.json](https://github.com/elfonochasis/viejaescuela-foundryvtt/releases/latest/download/system.json) | [vieja-escuela-ve.zip](https://github.com/elfonochasis/viejaescuela-foundryvtt/releases/latest/download/vieja-escuela-ve.zip) |
| [Dark Explorers TV](#dark-explorers-tv) | `dark-explorers` | [system.json](https://github.com/elfonochasis/foundryvtt_darkexplorers/releases/latest/download/system.json) | [dark-explorers.zip](https://github.com/elfonochasis/foundryvtt_darkexplorers/releases/latest/download/dark-explorers.zip) |
| [Hermanos de Sangre](#hermanos-de-sangre) | `hermanos-de-sangre` | [system.json](https://github.com/elfonochasis/foundryvtt_hermanosdesangre/releases/latest/download/system.json) | [hermanos-de-sangre.zip](https://github.com/elfonochasis/foundryvtt_hermanosdesangre/releases/latest/download/hermanos-de-sangre.zip) |
| [En la oscuridad](#en-la-oscuridad) | `enlaoscuridad` | [system.json](https://github.com/elfonochasis/foundryvtt_enlaoscuridad/releases/latest/download/system.json) | [enlaoscuridad.zip](https://github.com/elfonochasis/foundryvtt_enlaoscuridad/releases/latest/download/enlaoscuridad.zip) |
| [Hitos](#hitos) | `hitos` | [system.json](https://github.com/elfonochasis/Sistema-Hitos-Foundry-VTT/releases/latest/download/system.json) | [hitos.zip](https://github.com/elfonochasis/Sistema-Hitos-Foundry-VTT/releases/latest/download/hitos.zip) |
| [Gaslands: Repostado](#gaslands-repostado) | `gaslands` | [system.json](https://github.com/elfonochasis/foundryvtt_gaslands/releases/latest/download/system.json) | [gaslands.zip](https://github.com/elfonochasis/foundryvtt_gaslands/releases/latest/download/gaslands.zip) |
| [Fox One: Air Combat Wargame](#fox-one-air-combat-wargame) | `fox-one` | [system.json](https://github.com/elfonochasis/foundryvtt_foxone/releases/latest/download/system.json) | [fox-one.zip](https://github.com/elfonochasis/foundryvtt_foxone/releases/latest/download/fox-one.zip) |
| [SWD6 Redux](#swd6-redux) | `swd6redux` | [system.json](https://github.com/elfonochasis/foundryvtt_swd6redux/releases/latest/download/system.json) | [swd6redux.zip](https://github.com/elfonochasis/foundryvtt_swd6redux/releases/latest/download/swd6redux.zip) |
| [Blacksad](#blacksad) | `blacksad` | [system.json](https://github.com/elfonochasis/foundryvtt_blacksad/releases/latest/download/system.json) | [blacksad.zip](https://github.com/elfonochasis/foundryvtt_blacksad/releases/latest/download/blacksad.zip) |
| [Frostgrave y Stargrave](#frostgrave-y-stargrave) | `frostgrave` | [system.json](https://github.com/elfonochasis/foundryvtt_frostgrave/releases/latest/download/system.json) | [frostgrave.zip](https://github.com/elfonochasis/foundryvtt_frostgrave/releases/latest/download/frostgrave.zip) |
| [Peregrinos de la Ruina](#peregrinos-de-la-ruina) | `peregrinosruina` | [system.json](https://github.com/elfonochasis/foundryvtt_peregrinosruina/releases/latest/download/system.json) | [peregrinosruina.zip](https://github.com/elfonochasis/foundryvtt_peregrinosruina/releases/latest/download/peregrinosruina.zip) |
| [Helvéczia](#helvéczia) | `helveczia-es` | [system.json](https://github.com/elfonochasis/foundryvtt_helveczia/releases/latest/download/system.json) | [helveczia-es.zip](https://github.com/elfonochasis/foundryvtt_helveczia/releases/latest/download/helveczia-es.zip) |
| [Cthulhu Bay](#cthulhu-bay) | `cthulhubay` | [system.json](https://github.com/elfonochasis/foundryvtt_cthulhubay/releases/latest/download/system.json) | [cthulhubay.zip](https://github.com/elfonochasis/foundryvtt_cthulhubay/releases/latest/download/cthulhubay.zip) |
| [Vileborn](#vileborn) | `vileborn` | [system.json](https://github.com/elfonochasis/foundryvtt_vileborn/releases/latest/download/system.json) | [vileborn.zip](https://github.com/elfonochasis/foundryvtt_vileborn/releases/latest/download/vileborn.zip) |
| [Fanhunter](#fanhunter) | `fanhunter` | [system.json](https://github.com/elfonochasis/foundryvtt_fanhunter/releases/latest/download/system.json) | [fanhunter.zip](https://github.com/elfonochasis/foundryvtt_fanhunter/releases/latest/download/fanhunter.zip) |
| [War Stories](#war-stories) | `warstories` | [system.json](https://github.com/elfonochasis/foundryvtt_warstories/releases/latest/download/system.json) | [warstories.zip](https://github.com/elfonochasis/foundryvtt_warstories/releases/latest/download/warstories.zip) |
| [Por las Tierras Hundidas](#por-las-tierras-hundidas) | `porlastierrashundidas` | [system.json](https://github.com/elfonochasis/foundryvtt_porlastierrashundidas/releases/latest/download/system.json) | [porlastierrashundidas.zip](https://github.com/elfonochasis/foundryvtt_porlastierrashundidas/releases/latest/download/porlastierrashundidas.zip) |
| [Runecairn](#runecairn) | `runecairn` | [system.json](https://github.com/elfonochasis/foundryvtt_runecairn/releases/latest/download/system.json) | [runecairn.zip](https://github.com/elfonochasis/foundryvtt_runecairn/releases/latest/download/runecairn.zip) |
| [Power Rangers RPG](#power-rangers-rpg) | `powerrangersrpg` | [system.json](https://github.com/elfonochasis/foundryvtt_powerrangersrpg/releases/latest/download/system.json) | [powerrangersrpg.zip](https://github.com/elfonochasis/foundryvtt_powerrangersrpg/releases/latest/download/powerrangersrpg.zip) |
| [Dungeons & Kittens](#dungeons--kittens) | `dungeonandkittens` | [system.json](https://github.com/elfonochasis/foundryvtt_dungeonandkittens/releases/latest/download/system.json) | [dungeonandkittens.zip](https://github.com/elfonochasis/foundryvtt_dungeonandkittens/releases/latest/download/dungeonandkittens.zip) |
| [Far West](#far-west) | `farwest` | [system.json](https://github.com/elfonochasis/foundryvtt_farwest/releases/latest/download/system.json) | [farwest.zip](https://github.com/elfonochasis/foundryvtt_farwest/releases/latest/download/farwest.zip) |
| [Punkapocalyptic](#punkapocalyptic) | `punkapocalypticrpg` | [system.json](https://github.com/elfonochasis/foundryvtt_punkapocalypticrpg/releases/latest/download/system.json) | [punkapocalypticrpg.zip](https://github.com/elfonochasis/foundryvtt_punkapocalypticrpg/releases/latest/download/punkapocalypticrpg.zip) |
| [Thousand Suns](#thousand-suns) | `thousandsuns` | [system.json](https://github.com/elfonochasis/foundryvtt_thousandsuns/releases/latest/download/system.json) | [thousandsuns.zip](https://github.com/elfonochasis/foundryvtt_thousandsuns/releases/latest/download/thousandsuns.zip) |
| [Assassin's Creed](#assassins-creed) | `assasinscreed` | [system.json](https://github.com/elfonochasis/foundryvtt_assasinscreed/releases/latest/download/system.json) | [assasinscreed.zip](https://github.com/elfonochasis/foundryvtt_assasinscreed/releases/latest/download/assasinscreed.zip) |
| [Broken Tales](#broken-tales) | `brokentales` | [system.json](https://github.com/elfonochasis/foundryvtt_brokentales/releases/latest/download/system.json) | [brokentales.zip](https://github.com/elfonochasis/foundryvtt_brokentales/releases/latest/download/brokentales.zip) |
| [The Troubleshooters](#the-troubleshooters) | `thetroubleshooters` | [system.json](https://github.com/elfonochasis/foundryvtt_thetroubleshooters/releases/latest/download/system.json) | [thetroubleshooters.zip](https://github.com/elfonochasis/foundryvtt_thetroubleshooters/releases/latest/download/thetroubleshooters.zip) |
| [Raven](#raven) | `raven` | [system.json](https://github.com/elfonochasis/foundryvtt_raven/releases/latest/download/system.json) | [raven.zip](https://github.com/elfonochasis/foundryvtt_raven/releases/latest/download/raven.zip) |

| Módulo | ID | Manifiesto | Descarga |
|---|---|---|---|
| [Adventure Forge · Forja de Aventuras](#adventure-forge--forja-de-aventuras) | `adventure-forge` | [module.json](https://github.com/elfonochasis/foundryvtt_modulo_adventureforge/releases/latest/download/module.json) | [module.zip](https://github.com/elfonochasis/foundryvtt_modulo_adventureforge/releases/latest/download/module.zip) |

<details>
<summary><b>El catálogo se actualiza solo</b></summary>

[`catalogo.json`](catalogo.json) reúne todos los paquetes con su manifiesto, su descarga y la última versión publicada. Una acción lo revisa cada día, **añade cualquier repositorio nuevo de Foundry** que tenga release (para dejar uno fuera, ponlo en `excluir`) y rehace las portadas de [`docs/portadas`](docs/portadas) a partir de las capturas de cada repositorio. Los sistemas leen ese archivo para la ventana *Más sistemas y módulos* de Foundry, así que un sistema nuevo aparece en todos sin tener que actualizarlos.

</details>

---

# Sistemas

## La Marca del Este

<p align="center"><img src="https://raw.githubusercontent.com/elfonochasis/foundryvtt_marcadeleste/main/docs/img/combat.png" alt="Ficha de personaje, pestaña Combate" width="720"></p>
<p align="center"><img src="https://raw.githubusercontent.com/elfonochasis/foundryvtt_marcadeleste/main/docs/img/cronicas-ficha.png" alt="Ficha de Crónicas, pestaña Combate" width="355"> <img src="https://raw.githubusercontent.com/elfonochasis/foundryvtt_marcadeleste/main/docs/img/spells.png" alt="Pestaña Conjuros" width="355"></p>

[![Versión](https://img.shields.io/github/v/release/elfonochasis/foundryvtt_marcadeleste?label=versi%C3%B3n&color=2b6cb0)](https://github.com/elfonochasis/foundryvtt_marcadeleste/releases/latest) [![Foundry](https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fraw.githubusercontent.com%2Felfonochasis%2Ffoundryvtt_marcadeleste%2Fmain%2Fsystem.json&query=%24.compatibility.verified&label=Foundry&prefix=v&color=ff6400)](https://github.com/elfonochasis/foundryvtt_marcadeleste) [![Descargas](https://img.shields.io/github/downloads/elfonochasis/foundryvtt_marcadeleste/total?label=descargas&color=4c9a2a)](https://github.com/elfonochasis/foundryvtt_marcadeleste/releases) [![Último cambio](https://img.shields.io/github/last-commit/elfonochasis/foundryvtt_marcadeleste?label=%C3%BAltimo%20cambio)](https://github.com/elfonochasis/foundryvtt_marcadeleste/commits) [![Incidencias](https://img.shields.io/github/issues/elfonochasis/foundryvtt_marcadeleste?label=incidencias)](https://github.com/elfonochasis/foundryvtt_marcadeleste/issues)

> **Sistema oficial**, publicado con la autorización expresa de la editorial. El juego pertenece a sus autores y hace falta el manual para jugar.

Los tres juegos de La Marca del Este en un solo sistema. El Director elige el juego en los ajustes del mundo y cada uno queda aislado del resto, con sus hojas, sus reglas y sus compendios. Solo se automatiza lo que dicen los manuales, y cada automatismo se puede desactivar.

| Juego | Motor | En resumen |
|---|---|---|
| Aventuras en la Marca del Este (Caja Roja) | `osr` | CA descendente o ascendente, THAC0, 5 salvaciones, tiradas bajo característica |
| Crónicas de la Marca | `d20` | CA 10, bono de ataque, pruebas contra ND, categorías primarias y secundarias |
| Aventuras en la Marca Estelar | `estelar` | Ciencia ficción: salvaciones propias, mutaciones, poderes psiónicos, créditos |

- **Incluye:** asistente de creación de personajes, subida de nivel con rasgos automáticos, conjuros memorizables, herramientas del Director, diario del personaje y **47 compendios** (reglas básicas y suplementos: Tomo de magia, Manual de psiónica, Bestiario, Xorandor, clases como el Kenku o el Viajero de las estrellas y más de cien criaturas y PNJ de módulos).
- **Importadores:** personajes en JSON del generador de rpgutilities.com (con informe de lo que no se pudo trasladar) y escenas en lote, con el tamaño y la cuadrícula leídos del nombre del archivo.
- **Reglas opcionales de la Caja Verde:** experiencia opcional, cordura, lucha de masas, feudos, armas de asedio y tablas de críticos y pifias.
- **ID:** `marca-del-este`
- **Manifiesto:**
  ```
  https://github.com/elfonochasis/foundryvtt_marcadeleste/releases/latest/download/system.json
  ```
- **Enlaces:** [Repositorio](https://github.com/elfonochasis/foundryvtt_marcadeleste) · [Documentación](https://github.com/elfonochasis/foundryvtt_marcadeleste#readme) · [Versiones](https://github.com/elfonochasis/foundryvtt_marcadeleste/releases) · [Incidencias](https://github.com/elfonochasis/foundryvtt_marcadeleste/issues)
- **Créditos:** sistema oficial, publicado con la autorización expresa de la editorial; no incluye los manuales.

<sub>[↑ Volver al catálogo](#catálogo)</sub>

---

## CdB Engine · Walküre · Peacemaker

<p align="center"><img src="https://raw.githubusercontent.com/elfonochasis/foundryvtt_walkure/main/docs/img/expediente.webp" alt="Hoja de personaje: expediente" width="720"></p>
<p align="center"><img src="https://raw.githubusercontent.com/elfonochasis/foundryvtt_walkure/main/docs/img/habilidades.webp" alt="Pestaña Habilidades" width="355"> <img src="https://raw.githubusercontent.com/elfonochasis/foundryvtt_walkure/main/docs/img/rasgos.webp" alt="Pestaña Rasgos" width="355"></p>

[![Versión](https://img.shields.io/github/v/release/elfonochasis/foundryvtt_walkure?label=versi%C3%B3n&color=2b6cb0)](https://github.com/elfonochasis/foundryvtt_walkure/releases/latest) [![Foundry](https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fraw.githubusercontent.com%2Felfonochasis%2Ffoundryvtt_walkure%2Fmain%2Fsystem.json&query=%24.compatibility.verified&label=Foundry&prefix=v&color=ff6400)](https://github.com/elfonochasis/foundryvtt_walkure) [![Descargas](https://img.shields.io/github/downloads/elfonochasis/foundryvtt_walkure/total?label=descargas&color=4c9a2a)](https://github.com/elfonochasis/foundryvtt_walkure/releases) [![Último cambio](https://img.shields.io/github/last-commit/elfonochasis/foundryvtt_walkure?label=%C3%BAltimo%20cambio)](https://github.com/elfonochasis/foundryvtt_walkure/commits) [![Incidencias](https://img.shields.io/github/issues/elfonochasis/foundryvtt_walkure?label=incidencias)](https://github.com/elfonochasis/foundryvtt_walkure/issues)

> **Sistema oficial**, publicado con la autorización expresa de la editorial. El juego pertenece a sus autores y hace falta el manual para jugar.

Sistema **oficial** para jugar con el **CdB Engine**, el motor 2D6 de grados de éxito. Cada mundo elige su ambientación, y con ella cambian las habilidades disponibles, la creación de personajes, el aspecto de las hojas y los compendios visibles.

| Ambientación | En resumen |
|---|---|
| CdB Engine (genérico) | Fantasía, ciencia ficción o cualquier época de NT 1 a 10: razas, magia, psiónica y fe con maná, magia vanciana opcional |
| Walküre | La ucronía de la II Guerra Mundial y 2075, con el suplemento *Sturm und Drang*; hoja de expediente militar |
| Peacemaker | El Salvaje Oeste (1800-1899): procedencias, habilidades de época, fiabilidad de las armas; hoja de cartel de «Se busca» |

- **Incluye:** tiradas 2D6 + habilidad con grados de éxito y pifias, momentos de iniciativa y acciones de combate, heridas y fatiga, destino, humanidad y estrés, dones y maná, hojas de vehículo, retratos propios para PNJ y vehículos, importación de personajes en JSON y **45 compendios** para las tres ambientaciones (con los volúmenes de criaturas, el manual de equipo y vehículos, la magia vanciana, los objetos mágicos y el combate avanzado de CdB Engine).
- **Tipos de actor:** Personaje, PNJ y Vehículo.
- **ID:** `cdb-engine`
- **Manifiesto:**
  ```
  https://github.com/elfonochasis/foundryvtt_walkure/releases/latest/download/system.json
  ```
- **Enlaces:** [Repositorio](https://github.com/elfonochasis/foundryvtt_walkure) · [Documentación](https://github.com/elfonochasis/foundryvtt_walkure#readme) · [Versiones](https://github.com/elfonochasis/foundryvtt_walkure/releases) · [Incidencias](https://github.com/elfonochasis/foundryvtt_walkure/issues)
- **Licencia:** código bajo MIT. Los textos de *CdB Engine* y *Peacemaker* van en los compendios bajo CC BY-SA 4.0; para *Walküre* hace falta el manual, porque los compendios solo traen resúmenes.

<sub>[↑ Volver al catálogo](#catálogo)</sub>

---

## Hardboiled

<p align="center"><img src="https://raw.githubusercontent.com/elfonochasis/foundryvtt_hardboiled/main/docs/capturas/portada.jpg" alt="Hoja del investigador y tarjetas de chat" width="720"></p>
<p align="center"><img src="https://raw.githubusercontent.com/elfonochasis/foundryvtt_hardboiled/main/docs/capturas/hoja-ficha.jpg" alt="Pestaña Ficha" width="355"> <img src="https://raw.githubusercontent.com/elfonochasis/foundryvtt_hardboiled/main/docs/capturas/creacion-puntos.jpg" alt="Mesa de creación por puntos" width="355"></p>

[![Versión](https://img.shields.io/github/v/release/elfonochasis/foundryvtt_hardboiled?label=versi%C3%B3n&color=2b6cb0)](https://github.com/elfonochasis/foundryvtt_hardboiled/releases/latest) [![Foundry](https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fraw.githubusercontent.com%2Felfonochasis%2Ffoundryvtt_hardboiled%2Fmain%2Fsystem.json&query=%24.compatibility.verified&label=Foundry&prefix=v&color=ff6400)](https://github.com/elfonochasis/foundryvtt_hardboiled) [![Descargas](https://img.shields.io/github/downloads/elfonochasis/foundryvtt_hardboiled/total?label=descargas&color=4c9a2a)](https://github.com/elfonochasis/foundryvtt_hardboiled/releases) [![Último cambio](https://img.shields.io/github/last-commit/elfonochasis/foundryvtt_hardboiled?label=%C3%BAltimo%20cambio)](https://github.com/elfonochasis/foundryvtt_hardboiled/commits) [![Incidencias](https://img.shields.io/github/issues/elfonochasis/foundryvtt_hardboiled?label=incidencias)](https://github.com/elfonochasis/foundryvtt_hardboiled/issues)

> **Sistema oficial**, publicado con la autorización expresa de la editorial. El juego pertenece a sus autores y hace falta el manual para jugar.

Sistema para *Hardboiled*, el juego de rol de investigación noir de Mysterious Milk Productions (The Maltese Falcon System): detectives duros, ciudades corruptas y casos que se complican. La hoja imita un expediente policial de los años 30.

- **Incluye:** tiradas D100, creación de personajes por tiradas o por puntos, dotes investigativas, combate y arsenal (munición, cadencia, encasquillados, explosivos y venenos), persecuciones, atención policial y **9 compendios** (profesiones, dotes, armería, equipo, PNJ, personajes pregenerados, tablas y herramientas del DJ).
- **ID:** `hardboiled`
- **Manifiesto:**
  ```
  https://github.com/elfonochasis/foundryvtt_hardboiled/releases/latest/download/system.json
  ```
- **Enlaces:** [Repositorio](https://github.com/elfonochasis/foundryvtt_hardboiled) · [Documentación](https://github.com/elfonochasis/foundryvtt_hardboiled#readme) · [Versiones](https://github.com/elfonochasis/foundryvtt_hardboiled/releases) · [Incidencias](https://github.com/elfonochasis/foundryvtt_hardboiled/issues)
- **Licencia:** texto del juego © Pedro Gil y Jaime Conill Querol, CC BY-SA 4.0.

<sub>[↑ Volver al catálogo](#catálogo)</sub>

---

## Vieja Escuela

<p align="center"><img src="https://raw.githubusercontent.com/elfonochasis/viejaescuela-foundryvtt/main/docs/capturas/oeste.png" alt="Salvaje Oeste: hoja de personaje, tarjetas de chat y PNJ" width="720"></p>
<p align="center"><img src="https://raw.githubusercontent.com/elfonochasis/viejaescuela-foundryvtt/main/docs/capturas/selector.png" alt="Selector de juego al crear un mundo" width="355"> <img src="https://raw.githubusercontent.com/elfonochasis/viejaescuela-foundryvtt/main/docs/capturas/revisada.png" alt="Vieja Escuela" width="355"></p>

[![Versión](https://img.shields.io/github/v/release/elfonochasis/viejaescuela-foundryvtt?label=versi%C3%B3n&color=2b6cb0)](https://github.com/elfonochasis/viejaescuela-foundryvtt/releases/latest) [![Foundry](https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fraw.githubusercontent.com%2Felfonochasis%2Fviejaescuela-foundryvtt%2Fmain%2Fsystem.json&query=%24.compatibility.verified&label=Foundry&prefix=v&color=ff6400)](https://github.com/elfonochasis/viejaescuela-foundryvtt) [![Descargas](https://img.shields.io/github/downloads/elfonochasis/viejaescuela-foundryvtt/total?label=descargas&color=4c9a2a)](https://github.com/elfonochasis/viejaescuela-foundryvtt/releases) [![Último cambio](https://img.shields.io/github/last-commit/elfonochasis/viejaescuela-foundryvtt?label=%C3%BAltimo%20cambio)](https://github.com/elfonochasis/viejaescuela-foundryvtt/commits) [![Incidencias](https://img.shields.io/github/issues/elfonochasis/viejaescuela-foundryvtt?label=incidencias)](https://github.com/elfonochasis/viejaescuela-foundryvtt/issues)

> **No oficial.** El juego pertenece a sus autores y editoriales, y hace falta el manual para jugar.

Sistema para *Vieja Escuela* (edición revisada) y sus trece juegos hermanos. Todos comparten un motor ligero (d20 contra 11, ventaja y desventaja, trasfondos, talentos, instintos y agonía), pero cada ambientación tiene su identidad visual y sus reglas propias. El DJ elige el juego al crear el mundo.

- **Ambientaciones:** Vieja Escuela (revisada), Japón Feudal, Pulp, Salvaje Oeste, Zombies, Vieja Ciudad, Péplum, Nuestro Último Verano, Cyberpunk, ¡Arrr!, Cosmophobia, Vieja Máscara, Vieja Estrella y Viejos Mitos.
- **Incluye:** reglas propias automatizadas de cada juego (duelos, honor, infección, batalla naval, pánico, cordura…), **125 compendios** y la **Forja** para crear nuevas versiones del juego y exportarlas como módulo de Foundry.
- **ID:** `vieja-escuela-ve`
- **Manifiesto:**
  ```
  https://github.com/elfonochasis/viejaescuela-foundryvtt/releases/latest/download/system.json
  ```
- **Enlaces:** [Repositorio](https://github.com/elfonochasis/viejaescuela-foundryvtt) · [Documentación](https://github.com/elfonochasis/viejaescuela-foundryvtt#readme) · [Versiones](https://github.com/elfonochasis/viejaescuela-foundryvtt/releases) · [Incidencias](https://github.com/elfonochasis/viejaescuela-foundryvtt/issues)
- **Licencia:** contenido de juego bajo Open Game License 1.0a y las licencias de cada juego.

<sub>[↑ Volver al catálogo](#catálogo)</sub>

---

## Dark Explorers TV

<p align="center"><img src="https://raw.githubusercontent.com/elfonochasis/foundryvtt_darkexplorers/main/docs/capturas/investigador.webp" alt="Hoja de investigador" width="720"></p>
<p align="center"><img src="https://raw.githubusercontent.com/elfonochasis/foundryvtt_darkexplorers/main/docs/capturas/fantasma.webp" alt="Hoja de fantasma" width="355"> <img src="https://raw.githubusercontent.com/elfonochasis/foundryvtt_darkexplorers/main/docs/capturas/canal.webp" alt="El canal" width="355"></p>

[![Versión](https://img.shields.io/github/v/release/elfonochasis/foundryvtt_darkexplorers?label=versi%C3%B3n&color=2b6cb0)](https://github.com/elfonochasis/foundryvtt_darkexplorers/releases/latest) [![Foundry](https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fraw.githubusercontent.com%2Felfonochasis%2Ffoundryvtt_darkexplorers%2Fmain%2Fsystem.json&query=%24.compatibility.verified&label=Foundry&prefix=v&color=ff6400)](https://github.com/elfonochasis/foundryvtt_darkexplorers) [![Descargas](https://img.shields.io/github/downloads/elfonochasis/foundryvtt_darkexplorers/total?label=descargas&color=4c9a2a)](https://github.com/elfonochasis/foundryvtt_darkexplorers/releases) [![Último cambio](https://img.shields.io/github/last-commit/elfonochasis/foundryvtt_darkexplorers?label=%C3%BAltimo%20cambio)](https://github.com/elfonochasis/foundryvtt_darkexplorers/commits) [![Incidencias](https://img.shields.io/github/issues/elfonochasis/foundryvtt_darkexplorers?label=incidencias)](https://github.com/elfonochasis/foundryvtt_darkexplorers/issues)

> **No oficial.** El juego pertenece a sus autores y editoriales, y hace falta el manual para jugar.

Sistema **no oficial** para *Dark Explorers TV* (DETV), el juego narrativo de terror paranormal de Jesús Muñoz / perversod20: los personajes son el equipo de un programa de cazafantasmas que se emite en directo. Estética de expediente policial y cámara de visión nocturna, entre Phasmophobia y Expediente Warren. Se juega con las reglas del manual por defecto y los extras se activan uno a uno.

- **Fichas:** investigador (PV como electrocardiograma, EM como medidor EMF), fantasma con fases y filtros de cámara, canal de YouVideo con suscriptores y diario de pruebas que deduce los entes compatibles, PNJ y testigos.
- **Para el productor:** las lecturas de los gadgets (EMF, temperatura, LEDs, voces, spiritbox…) quedan pendientes hasta que las activa; sala de control con PV y EM del grupo, susurros privados y dispositivos desplegados.
- **En la mesa:** caza interactiva con cuenta atrás, reloj REC, efectos sincronizados con sonido (con modo suave para la fotosensibilidad) y chat del directo con público simulado, el chat real de tu canal de **Twitch** o ambos.
- **Compendios (13):** manual de referencia y guía del productor, el caso «Canción de cuna», 6 arquetipos, 39 gadgets, 6 investigadores pregenerados, bestiario original y 30 entes al estilo Phasmophobia, tablas aleatorias y macros.
- **ID:** `dark-explorers`
- **Manifiesto:**
  ```
  https://github.com/elfonochasis/foundryvtt_darkexplorers/releases/latest/download/system.json
  ```
- **Enlaces:** [Repositorio](https://github.com/elfonochasis/foundryvtt_darkexplorers) · [Documentación](https://github.com/elfonochasis/foundryvtt_darkexplorers#readme) · [Versiones](https://github.com/elfonochasis/foundryvtt_darkexplorers/releases) · [Incidencias](https://github.com/elfonochasis/foundryvtt_darkexplorers/issues)
- **Licencia:** *Dark Explorers TV* © Jesús Muñoz (perversod20), CC BY-NC-SA 4.0; la adaptación usa la misma licencia. *Phasmophobia* es una marca de Kinetic Games.

<sub>[↑ Volver al catálogo](#catálogo)</sub>

---

## Hermanos de Sangre

<p align="center"><img src="https://raw.githubusercontent.com/elfonochasis/foundryvtt_hermanosdesangre/main/docs/capturas/pj-expediente.webp" alt="Hoja de servicio del juego base con tarjetas de tirada, daño y daño aplicado" width="720"></p>
<p align="center"><img src="https://raw.githubusercontent.com/elfonochasis/foundryvtt_hermanosdesangre/main/docs/capturas/pj-kowloon.webp" alt="Hard Boiled: hoja neón y tarjetas con la regla de John Woo" width="355"> <img src="https://raw.githubusercontent.com/elfonochasis/foundryvtt_hermanosdesangre/main/docs/capturas/pj-irezumi.webp" alt="Blood of the Yakuza: hoja washi con sellos hanko" width="355"></p>

[![Versión](https://img.shields.io/github/v/release/elfonochasis/foundryvtt_hermanosdesangre?label=versi%C3%B3n&color=2b6cb0)](https://github.com/elfonochasis/foundryvtt_hermanosdesangre/releases/latest) [![Foundry](https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fraw.githubusercontent.com%2Felfonochasis%2Ffoundryvtt_hermanosdesangre%2Fmain%2Fsystem.json&query=%24.compatibility.verified&label=Foundry&prefix=v&color=ff6400)](https://github.com/elfonochasis/foundryvtt_hermanosdesangre) [![Descargas](https://img.shields.io/github/downloads/elfonochasis/foundryvtt_hermanosdesangre/total?label=descargas&color=4c9a2a)](https://github.com/elfonochasis/foundryvtt_hermanosdesangre/releases) [![Último cambio](https://img.shields.io/github/last-commit/elfonochasis/foundryvtt_hermanosdesangre?label=%C3%BAltimo%20cambio)](https://github.com/elfonochasis/foundryvtt_hermanosdesangre/commits) [![Incidencias](https://img.shields.io/github/issues/elfonochasis/foundryvtt_hermanosdesangre?label=incidencias)](https://github.com/elfonochasis/foundryvtt_hermanosdesangre/issues)

> **No oficial.** El juego pertenece a sus autores y editoriales, y hace falta el manual para jugar.

Sistema para *Hermanos de Sangre* (The Hills Press), el juego de rol de operaciones especiales, y sus hacks. El DJ elige la ambientación del mundo y hojas, chat, diálogos y pausa cambian de identidad: la hoja de personaje del manual, el neón de Kowloon o el washi y el irezumi.

- **Ambientaciones:** Hermanos de Sangre (base), Hard Boiled (cine de acción de Hong Kong) y Blood of the Yakuza; *A la deriva* (estrés y trauma) se activa aparte y combina con todas.
- **Incluye:** hojas con navegación vertical (personaje, PNJ, vehículo y objetos), Resolver la Situación con Dificultad y probabilidad en vivo, Efectos, daño con dados agrupados, Drama, reglas de John Woo, Jackie Chan, Chow Yun Fat, Johnny Wong, Tsui Hark/«Beat» Takeshi y Ringo Lam/Takashi Miike, hemorragia y fuego por asaltos, persecuciones y maniobras de vehículos, asistente de reclutamiento, generador de contactos KAG, Mesa del DJ y **23 compendios** (entrenamientos, habilidades, armas, equipo, 33 vehículos, PNJ, tablas, referencia y macros).
- **Tipos de actor:** Personaje, PNJ y Vehículo.
- **ID:** `hermanos-de-sangre`
- **Manifiesto:**
  ```
  https://github.com/elfonochasis/foundryvtt_hermanosdesangre/releases/latest/download/system.json
  ```
- **Enlaces:** [Repositorio](https://github.com/elfonochasis/foundryvtt_hermanosdesangre) · [Documentación](https://github.com/elfonochasis/foundryvtt_hermanosdesangre#readme) · [Versiones](https://github.com/elfonochasis/foundryvtt_hermanosdesangre/releases) · [Incidencias](https://github.com/elfonochasis/foundryvtt_hermanosdesangre/issues)
- **Licencia:** código bajo MIT. Hermanos de Sangre © The Hills Press; hacks de José Manuel Palacios Rodrigo. Hace falta el manual para el texto completo de las reglas.

<sub>[↑ Volver al catálogo](#catálogo)</sub>

---

## En la oscuridad

<p align="center"><img src="https://raw.githubusercontent.com/elfonochasis/foundryvtt_enlaoscuridad/main/docs/img/hoja-personaje.png" alt="Hoja de personaje y tarjeta de tirada" width="720"></p>

[![Versión](https://img.shields.io/github/v/release/elfonochasis/foundryvtt_enlaoscuridad?label=versi%C3%B3n&color=2b6cb0)](https://github.com/elfonochasis/foundryvtt_enlaoscuridad/releases/latest) [![Foundry](https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fraw.githubusercontent.com%2Felfonochasis%2Ffoundryvtt_enlaoscuridad%2Fmain%2Fsystem.json&query=%24.compatibility.verified&label=Foundry&prefix=v&color=ff6400)](https://github.com/elfonochasis/foundryvtt_enlaoscuridad) [![Descargas](https://img.shields.io/github/downloads/elfonochasis/foundryvtt_enlaoscuridad/total?label=descargas&color=4c9a2a)](https://github.com/elfonochasis/foundryvtt_enlaoscuridad/releases) [![Último cambio](https://img.shields.io/github/last-commit/elfonochasis/foundryvtt_enlaoscuridad?label=%C3%BAltimo%20cambio)](https://github.com/elfonochasis/foundryvtt_enlaoscuridad/commits) [![Incidencias](https://img.shields.io/github/issues/elfonochasis/foundryvtt_enlaoscuridad?label=incidencias)](https://github.com/elfonochasis/foundryvtt_enlaoscuridad/issues)

> **No oficial.** El juego pertenece a sus autores y editoriales, y hace falta el manual para jugar.

Sistema para *En la oscuridad*, el juego de rol de ciencia ficción transhumanista de Kobayashi publicado por The Hills Press: fundas corporales, portales de origen extraterrestre y vestigios alienígenas. Se tira 2D6 + atributo contra 7 y solo tiran los jugadores. Hojas negras con la estética del manual; solo se automatiza lo que aparece en él, y cada automatismo se puede desactivar.

- **Fichas:** personaje (CUERPO según la funda equipada, heridas normales y temporales, estrés y agotamiento, especialidades, talentos, experiencia y psiónica), PNJ, vehículo (Apéndice 2) y nave (combate espacial con la IAR).
- **En la mesa:** diálogo de tirada con especialidad, arma y definición de desafíos; resultados simples o de combate (10+ / 7-9 / 6-); repetir los 1 y *¡Maldito suertudo!* desde el chat; estrés, relajación, curación y psiónica; ataques de PNJ sin dados a los que los jugadores reaccionan y el Director aplica la consecuencia con un clic.
- **Para el Director:** panel con el estado del grupo y de los PNJ de la escena, peticiones de tirada, fin de combate, nuevo día y fin de partida con reparto de PE, tablas y PNJ rápidos; iniciativa sin tirada, estados y derrotados automáticos.
- **Compendios (13):** orígenes, formaciones, talentos, fundas, mejoras, equipo y armas, poderes psiónicos, armamento de vehículos, bestiario (antagonistas, PNJ de *Centinela*, vehículos y naves), tablas aleatorias, el manual completo con referencia rápida y hoja de campaña, la aventura *Centinela* y sus escenas.
- **ID:** `enlaoscuridad`
- **Manifiesto:**
  ```
  https://github.com/elfonochasis/foundryvtt_enlaoscuridad/releases/latest/download/system.json
  ```
- **Enlaces:** [Repositorio](https://github.com/elfonochasis/foundryvtt_enlaoscuridad) · [Documentación](https://github.com/elfonochasis/foundryvtt_enlaoscuridad#readme) · [Versiones](https://github.com/elfonochasis/foundryvtt_enlaoscuridad/releases) · [Incidencias](https://github.com/elfonochasis/foundryvtt_enlaoscuridad/issues)
- **Licencia:** *En la oscuridad* © 2019 The Hills Press (*Into the Dark* © 2018 Livres de l'Ours). Iconos de game-icons.net (CC BY 3.0).

<sub>[↑ Volver al catálogo](#catálogo)</sub>

---

## Hitos

<p align="center"><img src="https://raw.githubusercontent.com/elfonochasis/Sistema-Hitos-Foundry-VTT/main/docs/img/gallery.webp" alt="Las ocho ambientaciones con su propio tema" width="720"></p>
<p align="center"><img src="https://raw.githubusercontent.com/elfonochasis/Sistema-Hitos-Foundry-VTT/main/docs/img/selector.webp" alt="Selector de juego" width="355"> <img src="https://raw.githubusercontent.com/elfonochasis/Sistema-Hitos-Foundry-VTT/main/docs/img/welcome.webp" alt="Pantalla de bienvenida" width="355"></p>

[![Versión](https://img.shields.io/github/v/release/elfonochasis/Sistema-Hitos-Foundry-VTT?label=versi%C3%B3n&color=2b6cb0)](https://github.com/elfonochasis/Sistema-Hitos-Foundry-VTT/releases/latest) [![Foundry](https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fraw.githubusercontent.com%2Felfonochasis%2FSistema-Hitos-Foundry-VTT%2Fmain%2Fsystem.json&query=%24.compatibility.verified&label=Foundry&prefix=v&color=ff6400)](https://github.com/elfonochasis/Sistema-Hitos-Foundry-VTT) [![Descargas](https://img.shields.io/github/downloads/elfonochasis/Sistema-Hitos-Foundry-VTT/total?label=descargas&color=4c9a2a)](https://github.com/elfonochasis/Sistema-Hitos-Foundry-VTT/releases) [![Último cambio](https://img.shields.io/github/last-commit/elfonochasis/Sistema-Hitos-Foundry-VTT?label=%C3%BAltimo%20cambio)](https://github.com/elfonochasis/Sistema-Hitos-Foundry-VTT/commits) [![Incidencias](https://img.shields.io/github/issues/elfonochasis/Sistema-Hitos-Foundry-VTT?label=incidencias)](https://github.com/elfonochasis/Sistema-Hitos-Foundry-VTT/issues)

> **No oficial.** El juego pertenece a sus autores y editoriales, y hace falta el manual para jugar.

El **sistema Hitos** de Nosolorol para todos sus juegos: al elegir el juego del mundo cambian las hojas, las reglas derivadas, los contadores, el aspecto visual y los compendios. Los mundos de la versión 1.x se migran solos.

- **Juegos:** Hitos: Guía Genérica, Cultos Innombrables, Las Corrientes del Tiempo, 2084, Postapocalyptica: Mundo roto, Trauma Unit, Unrealms y Taura.
- **Incluye:** tema visual por juego (colores, tipografías, dados, anillos de token, tarjetas de chat), drama y aspectos, efectos activos, modo bloque e importador de PNJ y **29 compendios**.
- **Módulos recomendados (opcionales):** [Dice So Nice!](https://foundryvtt.com/packages/dice-so-nice), [Token Action HUD Core](https://foundryvtt.com/packages/token-action-hud-core) e [Item Piles](https://foundryvtt.com/packages/item-piles).
- **ID:** `hitos`
- **Manifiesto:**
  ```
  https://github.com/elfonochasis/Sistema-Hitos-Foundry-VTT/releases/latest/download/system.json
  ```
- **Enlaces:** [Repositorio](https://github.com/elfonochasis/Sistema-Hitos-Foundry-VTT) · [Documentación](https://github.com/elfonochasis/Sistema-Hitos-Foundry-VTT#readme) · [Versiones](https://github.com/elfonochasis/Sistema-Hitos-Foundry-VTT/releases) · [Incidencias](https://github.com/elfonochasis/Sistema-Hitos-Foundry-VTT/issues) · [Foundry Hub](https://foundryvtt-hub.com/package/hitos/)
- **Licencia:** sistema Hitos publicado por Nosolorol como Open Content bajo la OGL. No incluye el texto de los manuales.

<sub>[↑ Volver al catálogo](#catálogo)</sub>

---

## Gaslands: Repostado

<p align="center"><img src="https://raw.githubusercontent.com/elfonochasis/foundryvtt_gaslands/main/docs/capturas/vehiculo.webp" alt="Hoja de vehículo" width="720"></p>
<p align="center"><img src="https://raw.githubusercontent.com/elfonochasis/foundryvtt_gaslands/main/docs/capturas/escuderia.webp" alt="Escudería" width="355"> <img src="https://raw.githubusercontent.com/elfonochasis/foundryvtt_gaslands/main/docs/capturas/tanque.webp" alt="Tanque" width="355"></p>

[![Versión](https://img.shields.io/github/v/release/elfonochasis/foundryvtt_gaslands?label=versi%C3%B3n&color=2b6cb0)](https://github.com/elfonochasis/foundryvtt_gaslands/releases/latest) [![Foundry](https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fraw.githubusercontent.com%2Felfonochasis%2Ffoundryvtt_gaslands%2Fmain%2Fsystem.json&query=%24.compatibility.verified&label=Foundry&prefix=v&color=ff6400)](https://github.com/elfonochasis/foundryvtt_gaslands) [![Descargas](https://img.shields.io/github/downloads/elfonochasis/foundryvtt_gaslands/total?label=descargas&color=4c9a2a)](https://github.com/elfonochasis/foundryvtt_gaslands/releases) [![Último cambio](https://img.shields.io/github/last-commit/elfonochasis/foundryvtt_gaslands?label=%C3%BAltimo%20cambio)](https://github.com/elfonochasis/foundryvtt_gaslands/commits) [![Incidencias](https://img.shields.io/github/issues/elfonochasis/foundryvtt_gaslands?label=incidencias)](https://github.com/elfonochasis/foundryvtt_gaslands/issues)

> **No oficial.** El juego pertenece a sus autores y editoriales, y hace falta el manual para jugar.

Sistema **no oficial** para jugar a *Gaslands: Repostado* (HT Publishers), el wargame de carreras y combate de coches en un mundo postapocalíptico. Cada jugador lleva una escudería, la equipa en el taller y sale a la pista a escala real, donde el sistema mide, mueve y resuelve. Hace falta el manual: aquí solo hay valores de juego y resúmenes breves con su página.

- **Antes de la carrera:** escuderías con patrocinador, compra de vehículos y taller con armas, mejoras y ventajas; coste, casillas y restricciones se comprueban solos.
- **En la pista:** las 9 plantillas de movimiento y la de patinazo con las medidas del manual, marchas, dados de derrape con sus caras, ataques con arco, alcance y cobertura medidos sobre la escena, colisiones, pérdidas de control, siniestros y explosiones.
- **Dirección de carrera:** barra de turno que dice a quién le toca y qué falta, votos de la audiencia, pole, preparación automática de los **12 escenarios** del manual y recuento de sus condiciones de victoria.
- **Rivales automáticos** en tres dificultades, que se pueden pasar a una persona y al revés en plena carrera.
- **Campaña:** botín, abolladuras, lesiones, desventaja y sabotaje.
- **Compendios (10):** vehículos, escenografía y marcadores, armamento, mejoras y remolques, ventajas, patrocinadores, lesiones, reglas y escenarios, tablas y macros.
- **ID:** `gaslands`
- **Manifiesto:**
  ```
  https://github.com/elfonochasis/foundryvtt_gaslands/releases/latest/download/system.json
  ```
- **Enlaces:** [Repositorio](https://github.com/elfonochasis/foundryvtt_gaslands) · [Documentación](https://github.com/elfonochasis/foundryvtt_gaslands#readme) · [Versiones](https://github.com/elfonochasis/foundryvtt_gaslands/releases) · [Incidencias](https://github.com/elfonochasis/foundryvtt_gaslands/issues)
- **Créditos:** *Gaslands* es un juego de Mike Hutchinson (Planet Smasher Games), publicado por Osprey Games y en español por HT Publishers. Proyecto sin afiliación ni respaldo de los editores.

<sub>[↑ Volver al catálogo](#catálogo)</sub>

---

## Fox One: Air Combat Wargame

<p align="center"><img src="https://raw.githubusercontent.com/elfonochasis/foundryvtt_foxone/main/docs/capturas/caza.webp" alt="Hoja del caza" width="720"></p>
<p align="center"><img src="https://raw.githubusercontent.com/elfonochasis/foundryvtt_foxone/main/docs/capturas/escuadron-y-piloto.webp" alt="Escuadrón y piloto" width="355"> <img src="https://raw.githubusercontent.com/elfonochasis/foundryvtt_foxone/main/docs/capturas/activo.webp" alt="Activo No Jugador" width="355"></p>

[![Versión](https://img.shields.io/github/v/release/elfonochasis/foundryvtt_foxone?label=versi%C3%B3n&color=2b6cb0)](https://github.com/elfonochasis/foundryvtt_foxone/releases/latest) [![Foundry](https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fraw.githubusercontent.com%2Felfonochasis%2Ffoundryvtt_foxone%2Fmain%2Fsystem.json&query=%24.compatibility.verified&label=Foundry&prefix=v&color=ff6400)](https://github.com/elfonochasis/foundryvtt_foxone) [![Descargas](https://img.shields.io/github/downloads/elfonochasis/foundryvtt_foxone/total?label=descargas&color=4c9a2a)](https://github.com/elfonochasis/foundryvtt_foxone/releases) [![Último cambio](https://img.shields.io/github/last-commit/elfonochasis/foundryvtt_foxone?label=%C3%BAltimo%20cambio)](https://github.com/elfonochasis/foundryvtt_foxone/commits) [![Incidencias](https://img.shields.io/github/issues/elfonochasis/foundryvtt_foxone?label=incidencias)](https://github.com/elfonochasis/foundryvtt_foxone/issues)

> **No oficial.** El juego pertenece a sus autores y editoriales, y hace falta el manual para jugar.

Sistema **no oficial** para *Fox One: Air Combat Wargame* (Last Bullet Games), el wargame de combate aéreo moderno. Cubre las modalidades PvE, PvP (Alpha 1.2) y Campaña, con un Panel de Misión que lleva la ronda, las fases, las activaciones y los misiles en rumbo.

- **Vuelo sobre el mapa:** al seleccionar un caza aparece el abanico de plantillas de su velocidad con el porcentaje de éxito de cada una, el cono de ataque resultante y qué pasa si fallas. En PvP no se muestra nada hasta declarar la maniobra, como pide el reglamento.
- **Cabina:** marca un blanco y la hoja muestra el porcentaje de cada arma o por qué no puede disparar; contramedidas, daño crítico y misiles que siguen su rumbo.
- **Enemigos automáticos (PvE):** los Activos No Jugadores siguen la secuencia y los patrones de comportamiento del reglamento, a mano, solo movimiento o movimiento y cabina.
- **Bots para PvP:** escuadrones de 4 cazas que cumplen la modalidad y el escenario; cualquier caza puede pasar a bot y volver a un jugador.
- **Misiones:** Batalla Libre generada o Misiones Oficiales desplegadas, con las Áreas de Operaciones a escala de la peana de 20 mm.
- **Compendios (5):** cazas de *Alas de Acero*, Activos No Jugadores, armamento, Áreas de Operaciones, y referencia rápida y misiones.
- **ID:** `fox-one`
- **Manifiesto:**
  ```
  https://github.com/elfonochasis/foundryvtt_foxone/releases/latest/download/system.json
  ```
- **Enlaces:** [Repositorio](https://github.com/elfonochasis/foundryvtt_foxone) · [Documentación](https://github.com/elfonochasis/foundryvtt_foxone#readme) · [Versiones](https://github.com/elfonochasis/foundryvtt_foxone/releases) · [Incidencias](https://github.com/elfonochasis/foundryvtt_foxone/issues)
- **Créditos:** *Fox One: Air Combat Wargame*, ilustraciones y mapas © Last Bullet Games. Ilustraciones de aviones a través de Avioteca Táctica. Proyecto de aficionados sin afiliación.

<sub>[↑ Volver al catálogo](#catálogo)</sub>

---

## SWD6 Redux

<p align="center"><img src="https://raw.githubusercontent.com/elfonochasis/foundryvtt_swd6redux/main/docs/personaje.webp" alt="Hoja de personaje" width="720"></p>
<p align="center"><img src="https://raw.githubusercontent.com/elfonochasis/foundryvtt_swd6redux/main/docs/nave.webp" alt="Nave espacial" width="355"> <img src="https://raw.githubusercontent.com/elfonochasis/foundryvtt_swd6redux/main/docs/chat.webp" alt="Tarjetas del chat" width="355"></p>

[![Versión](https://img.shields.io/github/v/release/elfonochasis/foundryvtt_swd6redux?label=versi%C3%B3n&color=2b6cb0)](https://github.com/elfonochasis/foundryvtt_swd6redux/releases/latest) [![Foundry](https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fraw.githubusercontent.com%2Felfonochasis%2Ffoundryvtt_swd6redux%2Fmain%2Fsystem.json&query=%24.compatibility.verified&label=Foundry&prefix=v&color=ff6400)](https://github.com/elfonochasis/foundryvtt_swd6redux) [![Descargas](https://img.shields.io/github/downloads/elfonochasis/foundryvtt_swd6redux/total?label=descargas&color=4c9a2a)](https://github.com/elfonochasis/foundryvtt_swd6redux/releases) [![Último cambio](https://img.shields.io/github/last-commit/elfonochasis/foundryvtt_swd6redux?label=%C3%BAltimo%20cambio)](https://github.com/elfonochasis/foundryvtt_swd6redux/commits) [![Incidencias](https://img.shields.io/github/issues/elfonochasis/foundryvtt_swd6redux?label=incidencias)](https://github.com/elfonochasis/foundryvtt_swd6redux/issues)

> **No oficial.** El juego pertenece a sus autores y editoriales, y hace falta el manual para jugar.

Sistema en español para **SWD6 Redux (REUP)**, la versión revisada del clásico juego de rol D6 de la galaxia lejana. Automatiza las reglas y trae los datos de juego con la página donde consultarlos; para jugar hace falta el manual.

- **Hojas:** personaje con creación y recuento de dados, versión reducida para PNJ, droides y criaturas, y hoja de vehículo y nave con computadora de puntería, escudos por ángulo, sensores, armas y tripulación.
- **Dado salvaje y tiradas:** el 6 explota y, con un 1, el director decide en la propia tarjeta. Acciones múltiples, heridas, aturdimiento, armadura y poderes activos restan dados solos; Puntos de Personaje y de la Fuerza desde la tarjeta.
- **Combate:** alcance, escala, cobertura, visibilidad y localización medidos al fijar objetivos; resistencia con armadura o escudos, heridas, sistemas averiados e ionización; iniciativa por bandos.
- **Ilustraciones de tus manuales:** las recorta de tus propios PDF, en tu ordenador, para retratos, tokens y tarjetas; el sistema no reparte ninguna.
- **Compendios (16):** 26 plantillas, 107 especies (59 de Razas de la Galaxia), habilidades, ventajas y desventajas, 77 poderes de la Fuerza, armas, armaduras, equipo, PNJ, criaturas, droides, 24 vehículos, 34 naves, tablas, planetas y macros.
- **ID:** `swd6redux`
- **Manifiesto:**
  ```
  https://github.com/elfonochasis/foundryvtt_swd6redux/releases/latest/download/system.json
  ```
- **Enlaces:** [Repositorio](https://github.com/elfonochasis/foundryvtt_swd6redux) · [Documentación](https://github.com/elfonochasis/foundryvtt_swd6redux#readme) · [Versiones](https://github.com/elfonochasis/foundryvtt_swd6redux/releases) · [Incidencias](https://github.com/elfonochasis/foundryvtt_swd6redux/issues)
- **Licencia:** código bajo MIT. Star Wars es una marca de Lucasfilm Ltd.; proyecto de aficionados, gratuito y sin relación con Lucasfilm ni Disney.

<sub>[↑ Volver al catálogo](#catálogo)</sub>

---

## Blacksad

<p align="center"><img src="https://raw.githubusercontent.com/elfonochasis/foundryvtt_blacksad/main/docs/capturas/portada.jpg" alt="Hoja de personaje y tarjetas de chat" width="720"></p>
<p align="center"><img src="https://raw.githubusercontent.com/elfonochasis/foundryvtt_blacksad/main/docs/capturas/hoja-conciencia-baja.jpg" alt="Hoja de Ribs" width="355"> <img src="https://raw.githubusercontent.com/elfonochasis/foundryvtt_blacksad/main/docs/capturas/creacion.jpg" alt="Creación" width="355"></p>

[![Versión](https://img.shields.io/github/v/release/elfonochasis/foundryvtt_blacksad?label=versi%C3%B3n&color=2b6cb0)](https://github.com/elfonochasis/foundryvtt_blacksad/releases/latest) [![Foundry](https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fraw.githubusercontent.com%2Felfonochasis%2Ffoundryvtt_blacksad%2Fmain%2Fsystem.json&query=%24.compatibility.verified&label=Foundry&prefix=v&color=ff6400)](https://github.com/elfonochasis/foundryvtt_blacksad) [![Descargas](https://img.shields.io/github/downloads/elfonochasis/foundryvtt_blacksad/total?label=descargas&color=4c9a2a)](https://github.com/elfonochasis/foundryvtt_blacksad/releases) [![Último cambio](https://img.shields.io/github/last-commit/elfonochasis/foundryvtt_blacksad?label=%C3%BAltimo%20cambio)](https://github.com/elfonochasis/foundryvtt_blacksad/commits) [![Incidencias](https://img.shields.io/github/issues/elfonochasis/foundryvtt_blacksad?label=incidencias)](https://github.com/elfonochasis/foundryvtt_blacksad/issues)

> **No oficial.** El juego pertenece a sus autores y editoriales, y hace falta el manual para jugar.

Sistema no oficial en español para **Blacksad: Juego de Rol** (Nosolorol). La hoja es una página de cómic entintada cuyos márgenes se cierran según cae la Conciencia. Hace falta el manual para jugar.

- **Tiradas en el chat:** activa aspectos, repite dados, mueve puntos de rasgo y deja que el sistema cancele éxitos y fallos.
- **Moralidad:** encrucijadas, tentaciones, redención, Instinto y los ocho impulsos.
- **Combate por páginas y viñetas:** adelantarse, sorpresa, alcance medido en el mapa, heridas y primeros auxilios.
- **Mesa del caso:** escenario activo con sus aspectos, persecuciones, acciones prolongadas y reparto.
- **Compendios:** 19 personajes icónicos y de ejemplo, 43 secundarios, 43 escenarios, armas, rasgos y pantalla del director.
- **ID:** `blacksad`
- **Manifiesto:**
  ```
  https://github.com/elfonochasis/foundryvtt_blacksad/releases/latest/download/system.json
  ```
- **Enlaces:** [Repositorio](https://github.com/elfonochasis/foundryvtt_blacksad) · [Documentación](https://github.com/elfonochasis/foundryvtt_blacksad#readme) · [Versiones](https://github.com/elfonochasis/foundryvtt_blacksad/releases) · [Incidencias](https://github.com/elfonochasis/foundryvtt_blacksad/issues)
- **Licencia:** código bajo MIT. *Blacksad: Juego de Rol* © Nosolorol Ediciones; *Blacksad* © Dargaud, Díaz Canales y Guarnido. Proyecto de aficionados, gratuito y sin relación con ellos.

<sub>[↑ Volver al catálogo](#catálogo)</sub>

---

## Frostgrave y Stargrave

<p align="center"><img src="https://raw.githubusercontent.com/elfonochasis/foundryvtt_frostgrave/main/docs/capturas/figura-fg2.webp" alt="Frostgrave: hoja de figura" width="720"></p>
<p align="center"><img src="https://raw.githubusercontent.com/elfonochasis/foundryvtt_frostgrave/main/docs/capturas/banda-fg2.webp" alt="Frostgrave: banda" width="355"> <img src="https://raw.githubusercontent.com/elfonochasis/foundryvtt_frostgrave/main/docs/capturas/figura-sg.webp" alt="Stargrave: hoja de figura" width="355"></p>

[![Versión](https://img.shields.io/github/v/release/elfonochasis/foundryvtt_frostgrave?label=versi%C3%B3n&color=2b6cb0)](https://github.com/elfonochasis/foundryvtt_frostgrave/releases/latest) [![Foundry](https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fraw.githubusercontent.com%2Felfonochasis%2Ffoundryvtt_frostgrave%2Fmain%2Fsystem.json&query=%24.compatibility.verified&label=Foundry&prefix=v&color=ff6400)](https://github.com/elfonochasis/foundryvtt_frostgrave) [![Descargas](https://img.shields.io/github/downloads/elfonochasis/foundryvtt_frostgrave/total?label=descargas&color=4c9a2a)](https://github.com/elfonochasis/foundryvtt_frostgrave/releases) [![Último cambio](https://img.shields.io/github/last-commit/elfonochasis/foundryvtt_frostgrave?label=%C3%BAltimo%20cambio)](https://github.com/elfonochasis/foundryvtt_frostgrave/commits) [![Incidencias](https://img.shields.io/github/issues/elfonochasis/foundryvtt_frostgrave?label=incidencias)](https://github.com/elfonochasis/foundryvtt_frostgrave/issues)

> **No oficial.** El juego pertenece a sus autores y editoriales, y hace falta el manual para jugar.

Sistema **no oficial** para los wargames de escaramuzas de Joseph A. McCullough: *Frostgrave* (1.ª y 2.ª edición), con bandas de magos en la ciudad helada, y *Stargrave*, con tripulaciones en el espacio. Al elegir la ambientación cambian la interfaz, el chat y los dados, y cada hoja conserva el aspecto de su manual. Hacen falta los manuales: aquí solo hay valores de juego y resúmenes breves.

- **Antes de la partida:** creador de banda (`Mayús + C`) que lleva el dinero, los huecos, las escuelas o trasfondos y los especialistas; *Sorpréndeme* monta una banda válida al azar.
- **Mesa de guerra:** elige escenario y *Montar todo* crea la mesa a escala, reparte la escenografía, coloca los tesoros a las distancias del manual y despliega las bandas.
- **En la mesa:** turno y fases, plantillas de movimiento con terreno difícil y escalada, combate y disparo con cobertura medida, hechizos y poderes con potenciación, críticos y granadas, todo con atajos de teclado.
- **Criaturas** automáticas, asistidas o manuales según las prioridades de cada manual, y **órdenes** para que los aliados actúen solos.
- **Escenarios y campañas:** 20 de la 2.ª edición, 10 de la 1.ª y 10 de Stargrave; taller para crear mapas y escenarios propios, y campañas de misiones encadenadas con supervivencia, experiencia, bases y nave.
- **Compendios (8):** soldados, criaturas, equipo, hechizos y poderes, tesoros y artefactos, consulta y escenarios, tablas y macros.
- **ID:** `frostgrave`
- **Manifiesto:**
  ```
  https://github.com/elfonochasis/foundryvtt_frostgrave/releases/latest/download/system.json
  ```
- **Enlaces:** [Repositorio](https://github.com/elfonochasis/foundryvtt_frostgrave) · [Documentación](https://github.com/elfonochasis/foundryvtt_frostgrave#readme) · [Versiones](https://github.com/elfonochasis/foundryvtt_frostgrave/releases) · [Incidencias](https://github.com/elfonochasis/foundryvtt_frostgrave/issues)
- **Créditos:** *Frostgrave* y *Stargrave* son obras de Joseph A. McCullough publicadas por Osprey Games; proyecto sin afiliación. Iconos de game-icons.net (CC BY 3.0).

<sub>[↑ Volver al catálogo](#catálogo)</sub>

---

## Peregrinos de la Ruina

<p align="center"><img src="https://raw.githubusercontent.com/elfonochasis/foundryvtt_peregrinosruina/main/docs/capturas/hoja.jpg" alt="Hoja de peregrino" width="720"></p>
<p align="center"><img src="https://raw.githubusercontent.com/elfonochasis/foundryvtt_peregrinosruina/main/docs/capturas/chat.jpg" alt="Tarjetas de chat" width="355"> <img src="https://raw.githubusercontent.com/elfonochasis/foundryvtt_peregrinosruina/main/docs/capturas/creacion.jpg" alt="Creación" width="355"></p>

[![Versión](https://img.shields.io/github/v/release/elfonochasis/foundryvtt_peregrinosruina?label=versi%C3%B3n&color=2b6cb0)](https://github.com/elfonochasis/foundryvtt_peregrinosruina/releases/latest) [![Foundry](https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fraw.githubusercontent.com%2Felfonochasis%2Ffoundryvtt_peregrinosruina%2Fmain%2Fsystem.json&query=%24.compatibility.verified&label=Foundry&prefix=v&color=ff6400)](https://github.com/elfonochasis/foundryvtt_peregrinosruina) [![Descargas](https://img.shields.io/github/downloads/elfonochasis/foundryvtt_peregrinosruina/total?label=descargas&color=4c9a2a)](https://github.com/elfonochasis/foundryvtt_peregrinosruina/releases) [![Último cambio](https://img.shields.io/github/last-commit/elfonochasis/foundryvtt_peregrinosruina?label=%C3%BAltimo%20cambio)](https://github.com/elfonochasis/foundryvtt_peregrinosruina/commits) [![Incidencias](https://img.shields.io/github/issues/elfonochasis/foundryvtt_peregrinosruina?label=incidencias)](https://github.com/elfonochasis/foundryvtt_peregrinosruina/issues)

> **No oficial.** El juego pertenece a sus autores y editoriales, y hace falta el manual para jugar.

Sistema no oficial en español para **Peregrinos de la Ruina** (*Ruination Pilgrimage*, de Donn Stroud), terror medieval con el Panic Engine. La hoja es una estampa grabada en madera en la que la Muerte se acerca con cada Herida. Hace falta el manual para jugar.

- **Tiradas:** d100 con ventaja y desventaja calculadas, Pesar por cada fallo y tabla de desesperación automática.
- **Combate:** alcance medido en el mapa, armadura que se desgasta, críticos, Heridas, sangrado por asalto y tirada de muerte secreta.
- **Fe:** plegarias habladas y escritas, reliquias, santuarios, tatuajes, ángeles y exorcismos.
- **Mesa del Maestresala:** grupo, viaje, encuentros, tablas y generadores de demonios y empleados.
- **Compendios:** clases, 48 habilidades, equipo, 95 criaturas, 34 tablas y pantalla. Importa de tu PDF las láminas, el mapa y las aventuras.
- **ID:** `peregrinosruina`
- **Manifiesto:**
  ```
  https://github.com/elfonochasis/foundryvtt_peregrinosruina/releases/latest/download/system.json
  ```
- **Enlaces:** [Repositorio](https://github.com/elfonochasis/foundryvtt_peregrinosruina) · [Documentación](https://github.com/elfonochasis/foundryvtt_peregrinosruina#readme) · [Versiones](https://github.com/elfonochasis/foundryvtt_peregrinosruina/releases) · [Incidencias](https://github.com/elfonochasis/foundryvtt_peregrinosruina/issues)
- **Licencia:** código bajo MIT. *Peregrinos de la Ruina* © Donn Stroud y sus editores. Proyecto de aficionados, gratuito y sin relación con ellos.

<sub>[↑ Volver al catálogo](#catálogo)</sub>

---

## Helvéczia

<p align="center"><img src="https://raw.githubusercontent.com/elfonochasis/foundryvtt_helveczia/main/docs/capturas/hoja.jpg" alt="Hoja de personaje" width="720"></p>
<p align="center"><img src="https://raw.githubusercontent.com/elfonochasis/foundryvtt_helveczia/main/docs/capturas/chat.jpg" alt="Tarjetas de chat" width="355"> <img src="https://raw.githubusercontent.com/elfonochasis/foundryvtt_helveczia/main/docs/capturas/creacion.jpg" alt="Creación" width="355"></p>

[![Versión](https://img.shields.io/github/v/release/elfonochasis/foundryvtt_helveczia?label=versi%C3%B3n&color=2b6cb0)](https://github.com/elfonochasis/foundryvtt_helveczia/releases/latest) [![Foundry](https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fraw.githubusercontent.com%2Felfonochasis%2Ffoundryvtt_helveczia%2Fmain%2Fsystem.json&query=%24.compatibility.verified&label=Foundry&prefix=v&color=ff6400)](https://github.com/elfonochasis/foundryvtt_helveczia) [![Descargas](https://img.shields.io/github/downloads/elfonochasis/foundryvtt_helveczia/total?label=descargas&color=4c9a2a)](https://github.com/elfonochasis/foundryvtt_helveczia/releases) [![Último cambio](https://img.shields.io/github/last-commit/elfonochasis/foundryvtt_helveczia?label=%C3%BAltimo%20cambio)](https://github.com/elfonochasis/foundryvtt_helveczia/commits) [![Incidencias](https://img.shields.io/github/issues/elfonochasis/foundryvtt_helveczia?label=incidencias)](https://github.com/elfonochasis/foundryvtt_helveczia/issues)

> **No oficial.** El juego pertenece a sus autores y editoriales, y hace falta el manual para jugar.

Sistema no oficial en español para **Helvéczia**, la fantasía picaresca de Gabor Lux. La hoja es una página del manual, con orla y grabados de la época, y la Virtud, una regla entre el Diablo y la iglesia. Hace falta el manual para jugar.

- **Combate:** críticos con confirmación, muerte instantánea, armas de fuego con recarga y munición, pruebas de combate y especializaciones de guerrero.
- **Virtud y magia:** pecados, obras y sacramentos; conjuros memorizados y extra, componentes, sanación y exorcismo.
- **La Biblia del Diablo:** las 32 cartas de la baraja, las trampas y la deuda en la encrucijada.
- **Almanaque del director:** compañía, encuentros, clima, noches al raso, tesoros, venenos, nombres y experiencia.
- **Compendios:** 120 conjuros, equipo, objetos mágicos, 100 monstruos, 43 PNJ, tablas y pantalla. Importa de tu PDF los textos íntegros, las tablas literarias y la aventura.
- **ID:** `helveczia-es`
- **Manifiesto:**
  ```
  https://github.com/elfonochasis/foundryvtt_helveczia/releases/latest/download/system.json
  ```
- **Enlaces:** [Repositorio](https://github.com/elfonochasis/foundryvtt_helveczia) · [Documentación](https://github.com/elfonochasis/foundryvtt_helveczia#readme) · [Versiones](https://github.com/elfonochasis/foundryvtt_helveczia/releases) · [Incidencias](https://github.com/elfonochasis/foundryvtt_helveczia/issues)
- **Licencia:** código bajo MIT. *Helvéczia* © Gabor Lux y sus editores. Proyecto de aficionados, gratuito y sin relación con ellos.

<sub>[↑ Volver al catálogo](#catálogo)</sub>

---

## Cthulhu Bay

<p align="center"><img src="https://raw.githubusercontent.com/elfonochasis/foundryvtt_cthulhubay/main/docs/capturas/portada.jpg" alt="Hoja del investigador y tarjetas de chat" width="720"></p>
<p align="center"><img src="https://raw.githubusercontent.com/elfonochasis/foundryvtt_cthulhubay/main/docs/capturas/historia.jpg" alt="Una Historia" width="355"> <img src="https://raw.githubusercontent.com/elfonochasis/foundryvtt_cthulhubay/main/docs/capturas/chat.jpg" alt="Tarjetas de chat" width="355"></p>

[![Versión](https://img.shields.io/github/v/release/elfonochasis/foundryvtt_cthulhubay?label=versi%C3%B3n&color=2b6cb0)](https://github.com/elfonochasis/foundryvtt_cthulhubay/releases/latest) [![Foundry](https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fraw.githubusercontent.com%2Felfonochasis%2Ffoundryvtt_cthulhubay%2Fmain%2Fsystem.json&query=%24.compatibility.verified&label=Foundry&prefix=v&color=ff6400)](https://github.com/elfonochasis/foundryvtt_cthulhubay) [![Descargas](https://img.shields.io/github/downloads/elfonochasis/foundryvtt_cthulhubay/total?label=descargas&color=4c9a2a)](https://github.com/elfonochasis/foundryvtt_cthulhubay/releases) [![Último cambio](https://img.shields.io/github/last-commit/elfonochasis/foundryvtt_cthulhubay?label=%C3%BAltimo%20cambio)](https://github.com/elfonochasis/foundryvtt_cthulhubay/commits) [![Incidencias](https://img.shields.io/github/issues/elfonochasis/foundryvtt_cthulhubay?label=incidencias)](https://github.com/elfonochasis/foundryvtt_cthulhubay/issues)

> **No oficial.** El juego pertenece a sus autores y editoriales, y hace falta el manual para jugar.

Sistema no oficial en español para **Cthulhu Bay**, el juego de investigación y terror de Jack Gentile. La hoja es una plana de anuncios de los años veinte, con los grabados del manual, y el agua sube en cada Recurso con cada Tamaño perdido.

- **Chequeos:** el diálogo reúne rol, Objeto, preguntas, heridas y fobias, anula Ventajas con Desventajas y gasta lo que se usa. Los fallos bajan el dado, suman PR y abren la Tabla de Heridas o la de conmoción.
- **La mesa:** Reloj del Abismo, fondo de PR, Hoja de Pistas compartida, respuestas a las preguntas de la Historia y Valor de Investigación con su probabilidad.
- **Para el DJ:** entregar Pistas, activar Reacciones y eliminar Pistas sin descubrir, a mano o al azar; Epílogo por turnos con el destino de cada PJ.
- **Compendios:** las cuatro Historias del manual listas para jugar, 16 PJs, 27 PNJs, roles, Objetos, tablas y las reglas. También puedes crear tus propias Historias.
- **ID:** `cthulhubay`
- **Manifiesto:**
  ```
  https://github.com/elfonochasis/foundryvtt_cthulhubay/releases/latest/download/system.json
  ```
- **Enlaces:** [Repositorio](https://github.com/elfonochasis/foundryvtt_cthulhubay) · [Documentación](https://github.com/elfonochasis/foundryvtt_cthulhubay#readme) · [Versiones](https://github.com/elfonochasis/foundryvtt_cthulhubay/releases) · [Incidencias](https://github.com/elfonochasis/foundryvtt_cthulhubay/issues)
- **Licencia:** código bajo MIT. *Cthulhu Bay* es de Jack Gentile; editor original, Nigredo Press; edición española, Devir (<https://devir.es/ezines/>). Texto usado según la licencia general del manual. Proyecto de aficionados, gratuito y sin relación con ellos.

<sub>[↑ Volver al catálogo](#catálogo)</sub>

---

## Vileborn

<p align="center"><img src="https://raw.githubusercontent.com/elfonochasis/foundryvtt_vileborn/main/docs/capturas/hoja.jpg" alt="Hoja de personaje" width="720"></p>
<p align="center"><img src="https://raw.githubusercontent.com/elfonochasis/foundryvtt_vileborn/main/docs/capturas/chat.jpg" alt="Tarjetas de chat" width="355"> <img src="https://raw.githubusercontent.com/elfonochasis/foundryvtt_vileborn/main/docs/capturas/creacion.jpg" alt="Creación" width="355"></p>

[![Versión](https://img.shields.io/github/v/release/elfonochasis/foundryvtt_vileborn?label=versi%C3%B3n&color=2b6cb0)](https://github.com/elfonochasis/foundryvtt_vileborn/releases/latest) [![Foundry](https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fraw.githubusercontent.com%2Felfonochasis%2Ffoundryvtt_vileborn%2Fmain%2Fsystem.json&query=%24.compatibility.verified&label=Foundry&prefix=v&color=ff6400)](https://github.com/elfonochasis/foundryvtt_vileborn) [![Descargas](https://img.shields.io/github/downloads/elfonochasis/foundryvtt_vileborn/total?label=descargas&color=4c9a2a)](https://github.com/elfonochasis/foundryvtt_vileborn/releases) [![Último cambio](https://img.shields.io/github/last-commit/elfonochasis/foundryvtt_vileborn?label=%C3%BAltimo%20cambio)](https://github.com/elfonochasis/foundryvtt_vileborn/commits) [![Incidencias](https://img.shields.io/github/issues/elfonochasis/foundryvtt_vileborn?label=incidencias)](https://github.com/elfonochasis/foundryvtt_vileborn/issues)

> **No oficial.** El juego pertenece a sus autores y editoriales, y hace falta el manual para jugar.

Sistema no oficial en español para ***Vileborn: Abraza tu Oscuridad***, de Claudio Pustorino. La hoja es la lámina del vilnacido, con la figura en un anillo de rasgos, y la tinta de su herencia la va invadiendo. Hace falta el manual para jugar.

- **Tiradas:** pruebas, reacciones, ayudas, enfrentamientos y choques, con ventaja, dado oscuro y complicaciones que se reparten desde el chat.
- **Herencia:** 63 dones con sus efectos, impulso, ensueño y adicción.
- **Retos:** 24, con progreso, dificultades, dado oscuro y detonantes que se aplican al marcar la casilla.
- **Mesa de la Oscuridad:** acto, grupo, turnos, reacciones, tentaciones y complicaciones guardadas.
- **Compendios:** trasfondos, herencias, recursos, retos, 23 personajes secundarios, tablas y pantalla. Importa de tu PDF las ilustraciones y las páginas.
- **ID:** `vileborn`
- **Manifiesto:**
  ```
  https://github.com/elfonochasis/foundryvtt_vileborn/releases/latest/download/system.json
  ```
- **Enlaces:** [Repositorio](https://github.com/elfonochasis/foundryvtt_vileborn) · [Documentación](https://github.com/elfonochasis/foundryvtt_vileborn#readme) · [Versiones](https://github.com/elfonochasis/foundryvtt_vileborn/releases) · [Incidencias](https://github.com/elfonochasis/foundryvtt_vileborn/issues)
- **Licencia:** código bajo MIT. *Vileborn* © 2025 Horrible Games S.r.l.; edición española de Devir. Proyecto de aficionados, gratuito y sin relación con ellos.

<sub>[↑ Volver al catálogo](#catálogo)</sub>

---

## Fanhunter

<p align="center"><img src="https://raw.githubusercontent.com/elfonochasis/foundryvtt_fanhunter/main/docs/capturas/portada.jpg" alt="Ficha de narizón y tarjetas de chat" width="720"></p>
<p align="center"><img src="https://raw.githubusercontent.com/elfonochasis/foundryvtt_fanhunter/main/docs/capturas/panel.jpg" alt="Panel del Animador y tienda" width="355"> <img src="https://raw.githubusercontent.com/elfonochasis/foundryvtt_fanhunter/main/docs/capturas/dialogos.jpg" alt="Diálogos de chequeo y ataque" width="355"></p>

[![Versión](https://img.shields.io/github/v/release/elfonochasis/foundryvtt_fanhunter?label=versi%C3%B3n&color=2b6cb0)](https://github.com/elfonochasis/foundryvtt_fanhunter/releases/latest) [![Foundry](https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fraw.githubusercontent.com%2Felfonochasis%2Ffoundryvtt_fanhunter%2Fmain%2Fsystem.json&query=%24.compatibility.verified&label=Foundry&prefix=v&color=ff6400)](https://github.com/elfonochasis/foundryvtt_fanhunter) [![Descargas](https://img.shields.io/github/downloads/elfonochasis/foundryvtt_fanhunter/total?label=descargas&color=4c9a2a)](https://github.com/elfonochasis/foundryvtt_fanhunter/releases) [![Último cambio](https://img.shields.io/github/last-commit/elfonochasis/foundryvtt_fanhunter?label=%C3%BAltimo%20cambio)](https://github.com/elfonochasis/foundryvtt_fanhunter/commits) [![Incidencias](https://img.shields.io/github/issues/elfonochasis/foundryvtt_fanhunter?label=incidencias)](https://github.com/elfonochasis/foundryvtt_fanhunter/issues)

> **No oficial.** El juego pertenece a sus autores y editoriales, y hace falta el manual para jugar.

Sistema no oficial en español para **Fanhunter, el juego de rol epicodecadente** (3.ª edición). La ficha es la hoja oficial convertida en una página de tebeo. Si tienes el PDF, el sistema recorta de él el logotipo, los arquetipos y 28 retratos, en tu ordenador.

- **Chequeos:** los 6 se repiten, la potra se gasta desde la tarjeta y las consecuencias esperan a que aceptes el resultado. Competiciones, trabajo en peña y las tres soluciones para cuando falta la habilidad.
- **Tortas:** alcance medido en el mapa, apuntar, ráfagas, barridos, Maestría y Precisión, Defensa, blindajes A, M y X, munición especial, explosiones con desvío y estados automáticos en cada turno.
- **Para los narizones:** creación guiada con las cuentas a la vista, tienda, curas, gasto de peequis y macros arrastrables.
- **Para el Animador:** panel con el grupo, chequeos pedidos a la mesa, maneras de palmarla, canguelo, sesiones y aventuras, y una pantalla con las tablas.
- **Compendios:** 8 arquetipos, 24 superpoderes, 24 coñas, 12 taras, todo el equipo, vehículos y los personajillos del manual.
- **ID:** `fanhunter`
- **Manifiesto:**
  ```
  https://github.com/elfonochasis/foundryvtt_fanhunter/releases/latest/download/system.json
  ```
- **Enlaces:** [Repositorio](https://github.com/elfonochasis/foundryvtt_fanhunter) · [Documentación](https://github.com/elfonochasis/foundryvtt_fanhunter#readme) · [Versiones](https://github.com/elfonochasis/foundryvtt_fanhunter/releases) · [Incidencias](https://github.com/elfonochasis/foundryvtt_fanhunter/issues)
- **Licencia:** código bajo MIT. *Fanhunter: el juego de rol epicodecadente* © 2020 Jose María Ricart, Cels Piñol y Devir Iberia. Sin ilustraciones del manual; hace falta el manual para jugar. Proyecto de aficionados, gratuito y sin relación con ellos.

<sub>[↑ Volver al catálogo](#catálogo)</sub>

---

## War Stories

<p align="center"><img src="https://raw.githubusercontent.com/elfonochasis/foundryvtt_warstories/main/docs/capturas/personaje.jpg" alt="Hoja de personaje" width="720"></p>
<p align="center"><img src="https://raw.githubusercontent.com/elfonochasis/foundryvtt_warstories/main/docs/capturas/personaje-2.jpg" alt="Combate" width="355"> <img src="https://raw.githubusercontent.com/elfonochasis/foundryvtt_warstories/main/docs/capturas/chat.jpg" alt="Tarjetas de chat" width="355"></p>

[![Versión](https://img.shields.io/github/v/release/elfonochasis/foundryvtt_warstories?label=versi%C3%B3n&color=2b6cb0)](https://github.com/elfonochasis/foundryvtt_warstories/releases/latest) [![Foundry](https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fraw.githubusercontent.com%2Felfonochasis%2Ffoundryvtt_warstories%2Fmain%2Fsystem.json&query=%24.compatibility.verified&label=Foundry&prefix=v&color=ff6400)](https://github.com/elfonochasis/foundryvtt_warstories) [![Descargas](https://img.shields.io/github/downloads/elfonochasis/foundryvtt_warstories/total?label=descargas&color=4c9a2a)](https://github.com/elfonochasis/foundryvtt_warstories/releases) [![Último cambio](https://img.shields.io/github/last-commit/elfonochasis/foundryvtt_warstories?label=%C3%BAltimo%20cambio)](https://github.com/elfonochasis/foundryvtt_warstories/commits) [![Incidencias](https://img.shields.io/github/issues/elfonochasis/foundryvtt_warstories?label=incidencias)](https://github.com/elfonochasis/foundryvtt_warstories/issues)

> **No oficial.** El juego pertenece a sus autores y editoriales, y hace falta el manual para jugar.

Sistema no oficial en español e inglés para ***War Stories: A World War 2 RPG***, de Firelock Games. La hoja es el costado de un semioruga: tu nombre a plantilla sobre la chapa, la Resistencia en la estrella y la munición en cartuchos. Hace falta el manual para jugar.

- **Tiradas:** reserva a la vista, especializaciones y talentos que se marcan solos, forzar, Golpes de Suerte y FUBAR.
- **Combate:** cartas de iniciativa, alcance entre fichas, modos de fuego, supresión, explosivos, cobertura, heridas críticas y cura.
- **Vehículos:** dotación, blindaje por caras, proyectiles, averías y embestidas.
- **Puesto de mando:** pelotón, FUBAR, peticiones, peligros, marcha, encuentros, batallas y experiencia.
- **Compendios:** armas, equipo, rasgos, soldados, vehículos, combatientes, tablas y pantalla, en los dos idiomas. Importa de tu PDF las ilustraciones y las páginas.
- **ID:** `warstories`
- **Manifiesto:**
  ```
  https://github.com/elfonochasis/foundryvtt_warstories/releases/latest/download/system.json
  ```
- **Enlaces:** [Repositorio](https://github.com/elfonochasis/foundryvtt_warstories) · [Documentación](https://github.com/elfonochasis/foundryvtt_warstories#readme) · [Versiones](https://github.com/elfonochasis/foundryvtt_warstories/releases) · [Incidencias](https://github.com/elfonochasis/foundryvtt_warstories/issues)
- **Licencia:** código bajo MIT. *War Stories* es de Firelock Games. Proyecto de aficionados, gratuito y sin relación con la editorial.

<sub>[↑ Volver al catálogo](#catálogo)</sub>

---

## Por las Tierras Hundidas

<p align="center"><img src="https://raw.githubusercontent.com/elfonochasis/foundryvtt_porlastierrashundidas/main/docs/capturas/hoja.jpg" alt="Hoja de personaje" width="720"></p>
<p align="center"><img src="https://raw.githubusercontent.com/elfonochasis/foundryvtt_porlastierrashundidas/main/docs/capturas/creacion-libreto.jpg" alt="Creación con libreto" width="355"> <img src="https://raw.githubusercontent.com/elfonochasis/foundryvtt_porlastierrashundidas/main/docs/capturas/bestiario.jpg" alt="Criatura y objeto mágico" width="355"></p>

[![Versión](https://img.shields.io/github/v/release/elfonochasis/foundryvtt_porlastierrashundidas?label=versi%C3%B3n&color=2b6cb0)](https://github.com/elfonochasis/foundryvtt_porlastierrashundidas/releases/latest) [![Foundry](https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fraw.githubusercontent.com%2Felfonochasis%2Ffoundryvtt_porlastierrashundidas%2Fmain%2Fsystem.json&query=%24.compatibility.verified&label=Foundry&prefix=v&color=ff6400)](https://github.com/elfonochasis/foundryvtt_porlastierrashundidas) [![Descargas](https://img.shields.io/github/downloads/elfonochasis/foundryvtt_porlastierrashundidas/total?label=descargas&color=4c9a2a)](https://github.com/elfonochasis/foundryvtt_porlastierrashundidas/releases) [![Último cambio](https://img.shields.io/github/last-commit/elfonochasis/foundryvtt_porlastierrashundidas?label=%C3%BAltimo%20cambio)](https://github.com/elfonochasis/foundryvtt_porlastierrashundidas/commits) [![Incidencias](https://img.shields.io/github/issues/elfonochasis/foundryvtt_porlastierrashundidas?label=incidencias)](https://github.com/elfonochasis/foundryvtt_porlastierrashundidas/issues)

> **No oficial.** El juego pertenece a sus autores y editoriales, y hace falta el manual para jugar.

Sistema no oficial en **español e inglés** para **Por las Tierras Hundidas y otras aventuras**, el juego de espada y brujería de Flatland Games. La hoja es una bajada del cielo al fondo del mar: la marea sube al perder puntos de golpe y los atributos cuelgan como sondas. Si tienes los PDF del manual, los libretos o los mapas, el sistema saca de ellos los textos íntegros y las escenas, en tu ordenador.

- **Creación:** los trece libretos con sus tablas, el método rápido, clase a medida y personajes arcanos.
- **Fortuna y ayuda:** repetir, sumar +5 y engañar a la muerte desde la tarjeta; los compañeros prestan su habilidad.
- **Combate y magia:** iniciativa fija, moribundos, trucos que agotan, rituales con giro, salvaciones, concentración y efectos por rondas.
- **Para el director:** compañía, tiradas pedidas, experiencia, reacciones, viajes por mar, forjador de espíritus y batallas.
- **Compendios en las dos lenguas:** 123 magias, 53 dotes, equipo, 45 objetos mágicos, 113 criaturas y un diario de reglas.
- **ID:** `porlastierrashundidas`
- **Manifiesto:**
  ```
  https://github.com/elfonochasis/foundryvtt_porlastierrashundidas/releases/latest/download/system.json
  ```
- **Enlaces:** [Repositorio](https://github.com/elfonochasis/foundryvtt_porlastierrashundidas) · [Documentación](https://github.com/elfonochasis/foundryvtt_porlastierrashundidas#readme) · [Versiones](https://github.com/elfonochasis/foundryvtt_porlastierrashundidas/releases) · [Incidencias](https://github.com/elfonochasis/foundryvtt_porlastierrashundidas/issues)
- **Licencia:** código bajo MIT. *Through Sunken Lands and Other Adventures* © Flatland Games; edición española de Outremer. Sin ilustraciones ni textos del manual; hace falta el manual para jugar. Proyecto de aficionados, gratuito y sin relación con ellos.

<sub>[↑ Volver al catálogo](#catálogo)</sub>

---

## Runecairn

<p align="center"><img src="https://raw.githubusercontent.com/elfonochasis/foundryvtt_runecairn/main/docs/capturas/hoja.jpg" alt="Hoja de Aventurero" width="720"></p>
<p align="center"><img src="https://raw.githubusercontent.com/elfonochasis/foundryvtt_runecairn/main/docs/capturas/chat.jpg" alt="Tarjetas de chat" width="355"> <img src="https://raw.githubusercontent.com/elfonochasis/foundryvtt_runecairn/main/docs/capturas/monstruos.jpg" alt="Bestiario" width="355"></p>

[![Versión](https://img.shields.io/github/v/release/elfonochasis/foundryvtt_runecairn?label=versi%C3%B3n&color=2b6cb0)](https://github.com/elfonochasis/foundryvtt_runecairn/releases/latest) [![Foundry](https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fraw.githubusercontent.com%2Felfonochasis%2Ffoundryvtt_runecairn%2Fmain%2Fsystem.json&query=%24.compatibility.verified&label=Foundry&prefix=v&color=ff6400)](https://github.com/elfonochasis/foundryvtt_runecairn) [![Descargas](https://img.shields.io/github/downloads/elfonochasis/foundryvtt_runecairn/total?label=descargas&color=4c9a2a)](https://github.com/elfonochasis/foundryvtt_runecairn/releases) [![Último cambio](https://img.shields.io/github/last-commit/elfonochasis/foundryvtt_runecairn?label=%C3%BAltimo%20cambio)](https://github.com/elfonochasis/foundryvtt_runecairn/commits) [![Incidencias](https://img.shields.io/github/issues/elfonochasis/foundryvtt_runecairn?label=incidencias)](https://github.com/elfonochasis/foundryvtt_runecairn/issues)

> **No oficial.** El juego pertenece a sus autores y editoriales, y hace falta el manual para jugar.

Sistema no oficial en español e inglés para ***Runecairn***, la fantasía nórdica de Colin Le Sueur. La hoja es el ajuar de un túmulo: armas y objetos vikingos en grabados de época sobre negro, y una vitrina de diez huecos que la Fatiga va ocupando.

- **Combate:** ventaja al daño, resistencias, golpes atroces, reacciones desde la tarjeta del golpe, daño crítico y presagios.
- **Hogueras y almas:** descanso, mejoras, enemigos que renacen, muerte y almas que se recuperan o se pierden.
- **Automatismos de turno:** toxina, hemorragia, regeneración, rabia y sorpresa.
- **Fuego del Guardián:** grupo, generador de descensos y oráculo de runas para jugar en solitario.
- **Compendios en los dos idiomas:** clases, equipo, conjuros, las 110 criaturas del Bestiario, tablas y reglas a mano.
- **ID:** `runecairn`
- **Manifiesto:**
  ```
  https://github.com/elfonochasis/foundryvtt_runecairn/releases/latest/download/system.json
  ```
- **Enlaces:** [Repositorio](https://github.com/elfonochasis/foundryvtt_runecairn) · [Documentación](https://github.com/elfonochasis/foundryvtt_runecairn#readme) · [Versiones](https://github.com/elfonochasis/foundryvtt_runecairn/releases) · [Incidencias](https://github.com/elfonochasis/foundryvtt_runecairn/issues)
- **Licencia:** código bajo MIT; texto del juego bajo CC BY-SA 4.0, © Colin Le Sueur, By Odin's Beard RPG; ilustraciones de Kim Diaz Holm (CC BY 4.0) y grabados de época en dominio público. Proyecto de aficionados, gratuito y sin relación con ellos.

<sub>[↑ Volver al catálogo](#catálogo)</sub>

---

## Power Rangers RPG

<p align="center"><img src="https://raw.githubusercontent.com/elfonochasis/foundryvtt_powerrangersrpg/main/docs/capturas/portada.jpg" alt="Hoja transformada y tarjetas de chat" width="720"></p>
<p align="center"><img src="https://raw.githubusercontent.com/elfonochasis/foundryvtt_powerrangersrpg/main/docs/capturas/zord.jpg" alt="Zord y megaforma" width="355"> <img src="https://raw.githubusercontent.com/elfonochasis/foundryvtt_powerrangersrpg/main/docs/capturas/panel.jpg" alt="Sala de mando y amenaza" width="355"></p>

[![Versión](https://img.shields.io/github/v/release/elfonochasis/foundryvtt_powerrangersrpg?label=versi%C3%B3n&color=2b6cb0)](https://github.com/elfonochasis/foundryvtt_powerrangersrpg/releases/latest) [![Foundry](https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fraw.githubusercontent.com%2Felfonochasis%2Ffoundryvtt_powerrangersrpg%2Fmain%2Fsystem.json&query=%24.compatibility.verified&label=Foundry&prefix=v&color=ff6400)](https://github.com/elfonochasis/foundryvtt_powerrangersrpg) [![Descargas](https://img.shields.io/github/downloads/elfonochasis/foundryvtt_powerrangersrpg/total?label=descargas&color=4c9a2a)](https://github.com/elfonochasis/foundryvtt_powerrangersrpg/releases) [![Último cambio](https://img.shields.io/github/last-commit/elfonochasis/foundryvtt_powerrangersrpg?label=%C3%BAltimo%20cambio)](https://github.com/elfonochasis/foundryvtt_powerrangersrpg/commits) [![Incidencias](https://img.shields.io/github/issues/elfonochasis/foundryvtt_powerrangersrpg?label=incidencias)](https://github.com/elfonochasis/foundryvtt_powerrangersrpg/issues)

> **No oficial.** El juego pertenece a sus autores y editoriales, y hace falta el manual para jugar.

Sistema no oficial en español para ***Power Rangers Roleplaying Game***, el juego Essence20 de Renegade. La hoja es el instante de la transformación: un corte en diagonal entre el papel y tu color, que la inunda entera al transformarte. Si tienes el PDF, el sistema recorta de él los retratos, en tu ordenador.

- **Tiradas:** escalera de dados, ventaja y desventaja, especialidades, críticos, pifias y puntos de historia.
- **Rangers:** creación guiada y siete espectros hasta nivel 20, con usos y costes controlados.
- **Zords y megaformas:** se construyen a tu nivel y se combinan, con la salud de cada pieza por separado.
- **Amenazas** que crecen con sus datos nuevos, puntos débiles y resistencias.
- **Sala de mando:** equipo, tiradas pedidas, escenas, sesiones y daño a varias fichas.
- **ID:** `powerrangersrpg`
- **Manifiesto:**
  ```
  https://github.com/elfonochasis/foundryvtt_powerrangersrpg/releases/latest/download/system.json
  ```
- **Enlaces:** [Repositorio](https://github.com/elfonochasis/foundryvtt_powerrangersrpg) · [Documentación](https://github.com/elfonochasis/foundryvtt_powerrangersrpg/blob/main/docs/wiki/Home.md) · [Versiones](https://github.com/elfonochasis/foundryvtt_powerrangersrpg/releases) · [Incidencias](https://github.com/elfonochasis/foundryvtt_powerrangersrpg/issues)
- **Licencia:** código bajo MIT. *Power Rangers Roleplaying Game* es de Renegade Game Studios; Power Rangers, de SCG Power Rangers LLC y Hasbro. Sin ilustraciones del manual; hace falta el manual para jugar. Proyecto de aficionados, gratuito y sin relación con ellos.

<sub>[↑ Volver al catálogo](#catálogo)</sub>

---

## Dungeons & Kittens

<p align="center"><img src="https://raw.githubusercontent.com/elfonochasis/foundryvtt_dungeonandkittens/main/docs/capturas/portada.jpg" alt="Hoja de un gatito y tarjetas de chat" width="720"></p>
<p align="center"><img src="https://raw.githubusercontent.com/elfonochasis/foundryvtt_dungeonandkittens/main/docs/capturas/rina.jpg" alt="Riña de colmillos" width="355"> <img src="https://raw.githubusercontent.com/elfonochasis/foundryvtt_dungeonandkittens/main/docs/capturas/chat.jpg" alt="Tarjetas de chat" width="355"></p>

[![Versión](https://img.shields.io/github/v/release/elfonochasis/foundryvtt_dungeonandkittens?label=versi%C3%B3n&color=2b6cb0)](https://github.com/elfonochasis/foundryvtt_dungeonandkittens/releases/latest) [![Foundry](https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fraw.githubusercontent.com%2Felfonochasis%2Ffoundryvtt_dungeonandkittens%2Fmain%2Fsystem.json&query=%24.compatibility.verified&label=Foundry&prefix=v&color=ff6400)](https://github.com/elfonochasis/foundryvtt_dungeonandkittens) [![Descargas](https://img.shields.io/github/downloads/elfonochasis/foundryvtt_dungeonandkittens/total?label=descargas&color=4c9a2a)](https://github.com/elfonochasis/foundryvtt_dungeonandkittens/releases) [![Último cambio](https://img.shields.io/github/last-commit/elfonochasis/foundryvtt_dungeonandkittens?label=%C3%BAltimo%20cambio)](https://github.com/elfonochasis/foundryvtt_dungeonandkittens/commits) [![Incidencias](https://img.shields.io/github/issues/elfonochasis/foundryvtt_dungeonandkittens?label=incidencias)](https://github.com/elfonochasis/foundryvtt_dungeonandkittens/issues)

> **No oficial.** El juego pertenece a sus autores y editoriales, y hace falta el manual para jugar.

Sistema no oficial en español para ***Dungeons & Kittens***, el juego de gatitos desterrados de EDGE Studio. La hoja es un camino por las pinturas del manual, de la casa del árbol a la hoguera, con las cabezas de gato y la letra de la hoja oficial. El arte no se reparte: el sistema lo recorta de tu PDF, en tu ordenador; las capturas son sin importar.

- **Creación:** las 18 infancias con su gatributo y su mochila, en una ventana que lleva las cuentas, o al azar.
- **Tiradas y miaugia:** dados que se repiten desde el chat, triples, Amiaustad, 36 hechizos y accidentes miáugicos.
- **Riñas de colmillos y de garras:** iniciativa que pasa de bando, defensa guardada, estorbos y heridas.
- **El libro de la Narradora:** grupo, comidas y noches, tiradas pedidas, tareas largas, experiencia y Crimsonfief al azar.
- **Compendios:** infancias, hechizos, objetos purreciosos, 5 gatitos listos, 74 extras y 44 tablas.
- **ID:** `dungeonandkittens`
- **Manifiesto:**
  ```
  https://github.com/elfonochasis/foundryvtt_dungeonandkittens/releases/latest/download/system.json
  ```
- **Enlaces:** [Repositorio](https://github.com/elfonochasis/foundryvtt_dungeonandkittens) · [Documentación](https://github.com/elfonochasis/foundryvtt_dungeonandkittens#readme) · [Versiones](https://github.com/elfonochasis/foundryvtt_dungeonandkittens/releases) · [Incidencias](https://github.com/elfonochasis/foundryvtt_dungeonandkittens/issues)
- **Licencia:** código bajo MIT. *Dungeons & Kittens* es de sus autores y de EDGE Studio. Sin ilustraciones del manual; hace falta el manual para jugar. Proyecto de aficionados, gratuito y sin relación con ellos.

<sub>[↑ Volver al catálogo](#catálogo)</sub>

---

## Far West

<p align="center"><img src="https://raw.githubusercontent.com/elfonochasis/foundryvtt_farwest/main/docs/capturas/heroe.jpg" alt="Hoja de héroe" width="720"></p>
<p align="center"><img src="https://raw.githubusercontent.com/elfonochasis/foundryvtt_farwest/main/docs/capturas/heroe-2.jpg" alt="Espíritu y habilidades" width="355"> <img src="https://raw.githubusercontent.com/elfonochasis/foundryvtt_farwest/main/docs/capturas/chat.jpg" alt="Tarjetas de chat" width="355"></p>

[![Versión](https://img.shields.io/github/v/release/elfonochasis/foundryvtt_farwest?label=versi%C3%B3n&color=2b6cb0)](https://github.com/elfonochasis/foundryvtt_farwest/releases/latest) [![Foundry](https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fraw.githubusercontent.com%2Felfonochasis%2Ffoundryvtt_farwest%2Fmain%2Fsystem.json&query=%24.compatibility.verified&label=Foundry&prefix=v&color=ff6400)](https://github.com/elfonochasis/foundryvtt_farwest) [![Descargas](https://img.shields.io/github/downloads/elfonochasis/foundryvtt_farwest/total?label=descargas&color=4c9a2a)](https://github.com/elfonochasis/foundryvtt_farwest/releases) [![Último cambio](https://img.shields.io/github/last-commit/elfonochasis/foundryvtt_farwest?label=%C3%BAltimo%20cambio)](https://github.com/elfonochasis/foundryvtt_farwest/commits) [![Incidencias](https://img.shields.io/github/issues/elfonochasis/foundryvtt_farwest?label=incidencias)](https://github.com/elfonochasis/foundryvtt_farwest/issues)

> **No oficial.** El juego pertenece a sus autores y editoriales, y hace falta el manual para jugar.

Sistema no oficial en español e inglés para ***Far West***, el juego de wuxia y western de Adamant Entertainment. La hoja es un tambor de revólver: un atributo en cada recámara, el Espíritu en el cinto y cada herida, un balazo. Hace falta el manual para jugar.

- **Tiradas:** Dado Salvaje, Espíritu antes o después de tirar, aspectos, Destino y Joss, con la reserva a la vista.
- **Kung fu:** los 80 estilos reparten sus dados y lanzan sus tiradas enfrentadas con su tabla.
- **Combate:** maniobras, localizaciones, defensa que dura el asalto, Espíritu que frena el daño, heridas y deshacer. Duelos con miradas y desenfundar rápido.
- **Para los héroes:** creación guiada con ocho plantillas, experiencia, aprendizaje de estilos y macros arrastrables.
- **Para el Narrador:** panel con el grupo, tiradas pedidas, aspectos forzados, premios, peligros y generadores de aventuras, poblados y encuentros.
- **Compendios:** estilos, armas, bienes, ingenios, clanes, ventajas, animales, vehículos y tablas, en los dos idiomas.
- **ID:** `farwest`
- **Manifiesto:**
  ```
  https://github.com/elfonochasis/foundryvtt_farwest/releases/latest/download/system.json
  ```
- **Enlaces:** [Repositorio](https://github.com/elfonochasis/foundryvtt_farwest) · [Documentación](https://github.com/elfonochasis/foundryvtt_farwest#readme) · [Versiones](https://github.com/elfonochasis/foundryvtt_farwest/releases) · [Incidencias](https://github.com/elfonochasis/foundryvtt_farwest/issues)
- **Licencia:** código bajo MIT. *Far West* es de Adamant Entertainment. Proyecto de aficionados, gratuito y sin relación con la editorial.

<sub>[↑ Volver al catálogo](#catálogo)</sub>

---

## Punkapocalyptic

<p align="center"><img src="https://raw.githubusercontent.com/elfonochasis/foundryvtt_punkapocalypticrpg/main/docs/capturas/personaje.jpg" alt="Hoja de mercenario" width="720"></p>
<p align="center"><img src="https://raw.githubusercontent.com/elfonochasis/foundryvtt_punkapocalypticrpg/main/docs/capturas/vehiculo.jpg" alt="Hoja de vehículo" width="355"> <img src="https://raw.githubusercontent.com/elfonochasis/foundryvtt_punkapocalypticrpg/main/docs/capturas/chat.jpg" alt="Tarjetas de chat" width="355"></p>

[![Versión](https://img.shields.io/github/v/release/elfonochasis/foundryvtt_punkapocalypticrpg?label=versi%C3%B3n&color=2b6cb0)](https://github.com/elfonochasis/foundryvtt_punkapocalypticrpg/releases/latest) [![Foundry](https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fraw.githubusercontent.com%2Felfonochasis%2Ffoundryvtt_punkapocalypticrpg%2Fmain%2Fsystem.json&query=%24.compatibility.verified&label=Foundry&prefix=v&color=ff6400)](https://github.com/elfonochasis/foundryvtt_punkapocalypticrpg) [![Descargas](https://img.shields.io/github/downloads/elfonochasis/foundryvtt_punkapocalypticrpg/total?label=descargas&color=4c9a2a)](https://github.com/elfonochasis/foundryvtt_punkapocalypticrpg/releases) [![Último cambio](https://img.shields.io/github/last-commit/elfonochasis/foundryvtt_punkapocalypticrpg?label=%C3%BAltimo%20cambio)](https://github.com/elfonochasis/foundryvtt_punkapocalypticrpg/commits) [![Incidencias](https://img.shields.io/github/issues/elfonochasis/foundryvtt_punkapocalypticrpg?label=incidencias)](https://github.com/elfonochasis/foundryvtt_punkapocalypticrpg/issues)

> **No oficial.** El juego pertenece a sus autores y editoriales, y hace falta el manual para jugar.

Sistema no oficial en español para ***Punkapocalyptic: el juego de rol***, de Bad Roll Games. La hoja es una lámina de anatomía clavada en chapa: cada atributo está en su parte del cuerpo, la sangre sube con el daño y la cresta es de espray. Si tienes los PDF, el sistema recorta de ellos los retratos y el mapa, en tu ordenador.

- **Tiradas:** ventajas y complicaciones sumadas solas, daño con deshacer y potra compartida por el grupo.
- **Combate:** turnos rápidos y lentos, maniobras, reacciones, explosivos y chungos con su plazo.
- **Mercenarios:** creación y avance guiados, sendas, talentos, mutaciones, mojo, drogas y descanso.
- **Vehículos** con daño por partes, persecuciones, choques y gasofa.
- **Mesa de la DJ:** potra, misiones, entre misiones, tablas y criaturas a tu medida.
- **Compendios:** trasfondos, sendas, equipo, mutaciones, bestiario, vehículos y tablas.
- **ID:** `punkapocalypticrpg`
- **Manifiesto:**
  ```
  https://github.com/elfonochasis/foundryvtt_punkapocalypticrpg/releases/latest/download/system.json
  ```
- **Enlaces:** [Repositorio](https://github.com/elfonochasis/foundryvtt_punkapocalypticrpg) · [Documentación](https://github.com/elfonochasis/foundryvtt_punkapocalypticrpg/blob/main/docs/wiki/Home.md) · [Versiones](https://github.com/elfonochasis/foundryvtt_punkapocalypticrpg/releases) · [Incidencias](https://github.com/elfonochasis/foundryvtt_punkapocalypticrpg/issues)
- **Licencia:** código bajo MIT. *Punkapocalyptic* pertenece a Bad Roll Games y a Schwalb Entertainment. Sin ilustraciones del manual. Proyecto de aficionados, gratuito y sin relación con ellos.

<sub>[↑ Volver al catálogo](#catálogo)</sub>

---

## Thousand Suns

<p align="center"><img src="https://raw.githubusercontent.com/elfonochasis/foundryvtt_thousandsuns/main/docs/capturas/hoja.jpg" alt="Hoja de personaje" width="720"></p>
<p align="center"><img src="https://raw.githubusercontent.com/elfonochasis/foundryvtt_thousandsuns/main/docs/capturas/nave.jpg" alt="Hoja de nave" width="355"> <img src="https://raw.githubusercontent.com/elfonochasis/foundryvtt_thousandsuns/main/docs/capturas/chat.jpg" alt="Tarjetas de chat" width="355"></p>

[![Versión](https://img.shields.io/github/v/release/elfonochasis/foundryvtt_thousandsuns?label=versi%C3%B3n&color=2b6cb0)](https://github.com/elfonochasis/foundryvtt_thousandsuns/releases/latest) [![Foundry](https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fraw.githubusercontent.com%2Felfonochasis%2Ffoundryvtt_thousandsuns%2Fmain%2Fsystem.json&query=%24.compatibility.verified&label=Foundry&prefix=v&color=ff6400)](https://github.com/elfonochasis/foundryvtt_thousandsuns) [![Descargas](https://img.shields.io/github/downloads/elfonochasis/foundryvtt_thousandsuns/total?label=descargas&color=4c9a2a)](https://github.com/elfonochasis/foundryvtt_thousandsuns/releases) [![Último cambio](https://img.shields.io/github/last-commit/elfonochasis/foundryvtt_thousandsuns?label=%C3%BAltimo%20cambio)](https://github.com/elfonochasis/foundryvtt_thousandsuns/commits) [![Incidencias](https://img.shields.io/github/issues/elfonochasis/foundryvtt_thousandsuns?label=incidencias)](https://github.com/elfonochasis/foundryvtt_thousandsuns/issues)

> **No oficial.** El juego pertenece a sus autores y editoriales, y hace falta el manual para jugar.

Sistema no oficial en español para ***Thousand Suns***, el juego de ciencia ficción imperial de James Maliszewski. La hoja es la cubierta de un libro de bolsillo de los setenta: el retrato eclipsa un sol al perder Vitalidad, los atributos son cinco planetas y los puntos de acción, soles. Si tienes los PDF, el sistema saca de ellos las láminas, en tu ordenador.

- **Tiradas:** 2D12 con grados, especializaciones, ayudas, pruebas enfrentadas y extendidas. Puntos de acción y ganchos, también después de tirar.
- **Combate:** alcance medido, cobertura, fuego automático, granadas, maniobras, esquivas del blanco y daño con deshacer.
- **Psi, cibernética y drogas** con su coste y sus efectos.
- **Naves:** puestos del puente, pilotaje enfrentado, misiles, críticos, averías y reparaciones, con las reglas de *Starships* si las activas.
- **Personajes:** creación guiada con 10 especies, 9 mundos natales y 27 carreras.
- **Para quien dirige:** mesa de dirección, generadores de sectores, mundos, criaturas y aventuras, y comercio interestelar.
- **Compendios:** gente y robots, naves, vehículos, mundos, armas, equipo, implantes, poderes, rasgos y tablas, con la página del manual.
- **ID:** `thousandsuns`
- **Manifiesto:**
  ```
  https://github.com/elfonochasis/foundryvtt_thousandsuns/releases/latest/download/system.json
  ```
- **Enlaces:** [Repositorio](https://github.com/elfonochasis/foundryvtt_thousandsuns) · [Documentación](https://github.com/elfonochasis/foundryvtt_thousandsuns/blob/main/docs/wiki/Home.md) · [Versiones](https://github.com/elfonochasis/foundryvtt_thousandsuns/releases) · [Incidencias](https://github.com/elfonochasis/foundryvtt_thousandsuns/issues)
- **Licencia:** código bajo MIT. *Thousand Suns* pertenece a sus autores. Sin ilustraciones del manual. Proyecto de aficionados, gratuito y sin relación con ellos.

<sub>[↑ Volver al catálogo](#catálogo)</sub>

---

## Assassin's Creed

<p align="center"><img src="https://raw.githubusercontent.com/elfonochasis/foundryvtt_assasinscreed/main/docs/capturas/portada.jpg" alt="Hoja de descendiente y tarjetas de chat" width="720"></p>
<p align="center"><img src="https://raw.githubusercontent.com/elfonochasis/foundryvtt_assasinscreed/main/docs/capturas/testigo.jpg" alt="Hoja de testigo" width="355"> <img src="https://raw.githubusercontent.com/elfonochasis/foundryvtt_assasinscreed/main/docs/capturas/panel.jpg" alt="Consola del Lector" width="355"></p>

[![Versión](https://img.shields.io/github/v/release/elfonochasis/foundryvtt_assasinscreed?label=versi%C3%B3n&color=2b6cb0)](https://github.com/elfonochasis/foundryvtt_assasinscreed/releases/latest) [![Foundry](https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fraw.githubusercontent.com%2Felfonochasis%2Ffoundryvtt_assasinscreed%2Fmain%2Fsystem.json&query=%24.compatibility.verified&label=Foundry&prefix=v&color=ff6400)](https://github.com/elfonochasis/foundryvtt_assasinscreed) [![Descargas](https://img.shields.io/github/downloads/elfonochasis/foundryvtt_assasinscreed/total?label=descargas&color=4c9a2a)](https://github.com/elfonochasis/foundryvtt_assasinscreed/releases) [![Último cambio](https://img.shields.io/github/last-commit/elfonochasis/foundryvtt_assasinscreed?label=%C3%BAltimo%20cambio)](https://github.com/elfonochasis/foundryvtt_assasinscreed/commits) [![Incidencias](https://img.shields.io/github/issues/elfonochasis/foundryvtt_assasinscreed?label=incidencias)](https://github.com/elfonochasis/foundryvtt_assasinscreed/issues)

> **No oficial.** El juego pertenece a sus autores y editoriales, y hace falta el manual para jugar.

Sistema no oficial en español para ***Assassin's Creed: El juego de rol***. La hoja es un recuerdo que se rehace mientras caes hacia él: un grabado de la época partido en franjas, los enfoques como cadenas de eslabones y una hélice que baja del 25 al 100 %. Si tienes los PDF, el sistema saca de ellos los testigos y las secuencias, en tu ordenador.

- **Pruebas:** enfoque y reacción con rasgos, equipo, incrementos y dados adicionales. Daño y contratiempos automáticos, con deshacer.
- **Personajes:** descendientes y testigos, sincronía y sangrado, antepasados, experiencia y creación guiada.
- **Para quien dirige:** consola con la dotación, objetivos clave, contratiempos, modificadores y peticiones de tirada.
- **Compendios:** cartas de habilidad, Fragmentos del Edén, personajes de muestra originales y pantalla, con la página del manual.
- **ID:** `assasinscreed`
- **Manifiesto:**
  ```
  https://github.com/elfonochasis/foundryvtt_assasinscreed/releases/latest/download/system.json
  ```
- **Enlaces:** [Repositorio](https://github.com/elfonochasis/foundryvtt_assasinscreed) · [Documentación](https://github.com/elfonochasis/foundryvtt_assasinscreed/blob/main/docs/wiki/Home.md) · [Versiones](https://github.com/elfonochasis/foundryvtt_assasinscreed/releases) · [Incidencias](https://github.com/elfonochasis/foundryvtt_assasinscreed/issues)
- **Licencia:** código bajo MIT. *Assassin's Creed* es de Ubisoft; el juego de rol, de CMON, con edición española de Devir. Sin ilustraciones ni textos de los manuales. Proyecto de aficionados, gratuito y sin relación con ellos.

<sub>[↑ Volver al catálogo](#catálogo)</sub>

---

## Broken Tales

<p align="center"><img src="https://raw.githubusercontent.com/elfonochasis/foundryvtt_brokentales/main/docs/capturas/cazador.webp" alt="Hoja de Cazador" width="720"></p>
<p align="center"><img src="https://raw.githubusercontent.com/elfonochasis/foundryvtt_brokentales/main/docs/capturas/prueba.webp" alt="La prueba" width="355"> <img src="https://raw.githubusercontent.com/elfonochasis/foundryvtt_brokentales/main/docs/capturas/mesa.webp" alt="Mesa del Narrador" width="355"></p>

[![Versión](https://img.shields.io/github/v/release/elfonochasis/foundryvtt_brokentales?label=versi%C3%B3n&color=2b6cb0)](https://github.com/elfonochasis/foundryvtt_brokentales/releases/latest) [![Foundry](https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fraw.githubusercontent.com%2Felfonochasis%2Ffoundryvtt_brokentales%2Fmain%2Fsystem.json&query=%24.compatibility.verified&label=Foundry&prefix=v&color=ff6400)](https://github.com/elfonochasis/foundryvtt_brokentales) [![Descargas](https://img.shields.io/github/downloads/elfonochasis/foundryvtt_brokentales/total?label=descargas&color=4c9a2a)](https://github.com/elfonochasis/foundryvtt_brokentales/releases) [![Último cambio](https://img.shields.io/github/last-commit/elfonochasis/foundryvtt_brokentales?label=%C3%BAltimo%20cambio)](https://github.com/elfonochasis/foundryvtt_brokentales/commits) [![Incidencias](https://img.shields.io/github/issues/elfonochasis/foundryvtt_brokentales?label=incidencias)](https://github.com/elfonochasis/foundryvtt_brokentales/issues)

> **No oficial.** El juego pertenece a sus autores y editoriales, y hacen falta los manuales para jugar.

Sistema no oficial en español e inglés para ***Broken Tales***, el juego de cuentos rotos de Alberto Tronchi con el sistema Monad Echo. La hoja es una página de cuento rota por la mitad: arriba, sobre papel, el villano que fue; debajo de la rotura, en negro y rojo, su ego oscuro y sus Heridas.

- **La prueba:** descriptor, dones, Soma y dados, viendo cuánto falta para cada triunfo y el riesgo de sacar un 1. La tarjeta trae la Herida, el coste, el incremento y deshacer.
- **La hoja:** Soma en gotas, Heridas con su descriptor, casillas de «Érase una vez…» y ego oscuro que tiñe la hoja de rojo.
- **Para los jugadores:** interludios con sus PX, avances de campaña, macros de dones y hoja de aldeano para La Aldea.
- **Para el Narrador:** mesa con el grupo, pruebas pedidas con su Nivel de Oposición, intercambios, escenas, interludios y fin de escenario.
- **Compendios:** 46 Cazadores (manual básico, *The Broken Ones* y *Lost Stories*), 24 presencias oscuras y PNJ, 26 dones genéricos, los 17 tesoros de la Orden, los 21 roles de aldeano, las tablas de rasgos y pertenencias y un diario de ayudas de juego, con resúmenes propios y la página del manual.
- **Tus ilustraciones:** importa los retratos desde tu propio PDF de «Hojas de cazador».
- **ID:** `brokentales`
- **Manifiesto:**
  ```
  https://github.com/elfonochasis/foundryvtt_brokentales/releases/latest/download/system.json
  ```
- **Enlaces:** [Repositorio](https://github.com/elfonochasis/foundryvtt_brokentales) · [Documentación](https://github.com/elfonochasis/foundryvtt_brokentales#readme) · [Versiones](https://github.com/elfonochasis/foundryvtt_brokentales/releases) · [Incidencias](https://github.com/elfonochasis/foundryvtt_brokentales/issues)
- **Licencia:** código bajo MIT. *Broken Tales* es de Alberto Tronchi y The World Anvil Publishing (Devir en español). Proyecto de aficionados, gratuito y sin relación con la editorial.

<sub>[↑ Volver al catálogo](#catálogo)</sub>

---

## The Troubleshooters

<p align="center"><img src="https://raw.githubusercontent.com/elfonochasis/foundryvtt_thetroubleshooters/main/docs/capturas/pasaporte.jpg" alt="El Pasaporte" width="720"></p>
<p align="center"><img src="https://raw.githubusercontent.com/elfonochasis/foundryvtt_thetroubleshooters/main/docs/capturas/pasaporte-2.jpg" alt="Habilidades" width="355"> <img src="https://raw.githubusercontent.com/elfonochasis/foundryvtt_thetroubleshooters/main/docs/capturas/chat.jpg" alt="Tarjetas de chat" width="355"></p>

[![Versión](https://img.shields.io/github/v/release/elfonochasis/foundryvtt_thetroubleshooters?label=versi%C3%B3n&color=2b6cb0)](https://github.com/elfonochasis/foundryvtt_thetroubleshooters/releases/latest) [![Foundry](https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fraw.githubusercontent.com%2Felfonochasis%2Ffoundryvtt_thetroubleshooters%2Fmain%2Fsystem.json&query=%24.compatibility.verified&label=Foundry&prefix=v&color=ff6400)](https://github.com/elfonochasis/foundryvtt_thetroubleshooters) [![Descargas](https://img.shields.io/github/downloads/elfonochasis/foundryvtt_thetroubleshooters/total?label=descargas&color=4c9a2a)](https://github.com/elfonochasis/foundryvtt_thetroubleshooters/releases) [![Último cambio](https://img.shields.io/github/last-commit/elfonochasis/foundryvtt_thetroubleshooters?label=%C3%BAltimo%20cambio)](https://github.com/elfonochasis/foundryvtt_thetroubleshooters/commits) [![Incidencias](https://img.shields.io/github/issues/elfonochasis/foundryvtt_thetroubleshooters?label=incidencias)](https://github.com/elfonochasis/foundryvtt_thetroubleshooters/issues)

> **No oficial.** El juego pertenece a sus autores y editoriales, y hace falta el manual para jugar.

Sistema no oficial en español para ***The Troubleshooters***, el juego de aventuras de acción al estilo del tebeo francobelga. La hoja es el pasaporte del personaje abierto sobre una página de álbum de línea clara.

- **La hoja:** Vitalidad en estrellas de golpe, Puntos de Historia en doce fichas, cinco kits como visados sellados y complicaciones en bocadillos con sus botones para ganar puntos.
- **Las tiradas:** porcentaje con modificadores en las unidades (o la regla opcional del 5 %), Karma en los dobles, dar la vuelta, repetir y tiradas enfrentadas desde la tarjeta.
- **El combate:** iniciativa por Alerta, opciones de ataque, munición, defensa, daño que explota, protección y estados, con deshacer.
- **Para los jugadores:** creación guiada con las 15 plantillas, macros, experiencia y tiempo de inactividad.
- **Para el Director:** mesa con el grupo, hoja de pistas, desafíos, duelos, otros peligros y personajes improvisados.
- **Compendios:** 56 talentos, 18 complicaciones, 80 kits, 17 inventos, 26 armas, 52 amenazas, tablas y pantalla, con la página del manual.
- **ID:** `thetroubleshooters`
- **Manifiesto:**
  ```
  https://github.com/elfonochasis/foundryvtt_thetroubleshooters/releases/latest/download/system.json
  ```
- **Enlaces:** [Repositorio](https://github.com/elfonochasis/foundryvtt_thetroubleshooters) · [Documentación](https://github.com/elfonochasis/foundryvtt_thetroubleshooters#readme) · [Versiones](https://github.com/elfonochasis/foundryvtt_thetroubleshooters/releases) · [Incidencias](https://github.com/elfonochasis/foundryvtt_thetroubleshooters/issues)
- **Licencia:** código bajo MIT. *The Troubleshooters* es de Helmgast AB (Shadowlands Ediciones en español). Proyecto de aficionados, gratuito y sin relación con la editorial.

<sub>[↑ Volver al catálogo](#catálogo)</sub>

---

## Raven

<p align="center"><img src="https://raw.githubusercontent.com/elfonochasis/foundryvtt_raven/main/docs/capturas/portada.jpg" alt="Libro de personaje" width="720"></p>
<p align="center"><img src="https://raw.githubusercontent.com/elfonochasis/foundryvtt_raven/main/docs/capturas/hoja-2.jpg" alt="Secuelas y acciones" width="355"> <img src="https://raw.githubusercontent.com/elfonochasis/foundryvtt_raven/main/docs/capturas/mesa.jpg" alt="Diario de la Voz Tenebrosa" width="355"></p>

[![Versión](https://img.shields.io/github/v/release/elfonochasis/foundryvtt_raven?label=versi%C3%B3n&color=2b6cb0)](https://github.com/elfonochasis/foundryvtt_raven/releases/latest) [![Foundry](https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fraw.githubusercontent.com%2Felfonochasis%2Ffoundryvtt_raven%2Fmain%2Fsystem.json&query=%24.compatibility.verified&label=Foundry&prefix=v&color=ff6400)](https://github.com/elfonochasis/foundryvtt_raven) [![Descargas](https://img.shields.io/github/downloads/elfonochasis/foundryvtt_raven/total?label=descargas&color=4c9a2a)](https://github.com/elfonochasis/foundryvtt_raven/releases) [![Último cambio](https://img.shields.io/github/last-commit/elfonochasis/foundryvtt_raven?label=%C3%BAltimo%20cambio)](https://github.com/elfonochasis/foundryvtt_raven/commits) [![Incidencias](https://img.shields.io/github/issues/elfonochasis/foundryvtt_raven?label=incidencias)](https://github.com/elfonochasis/foundryvtt_raven/issues)

> **No oficial.** El juego pertenece a sus autores y editoriales, y hace falta el manual para jugar.

Sistema no oficial en español para ***Raven***, el juego de terror gótico inspirado en Edgar Allan Poe. Por la hoja se desciende entre los grabados que Gustave Doré hizo para *The Raven*.

- **La hoja:** las seis personalidades son palabras que crecen con sus dados, cada secuela es un cuervo en la rama y la niebla sube con cada paso.
- **Las tiradas:** dados Corvus y de Niebla propios, compatibles con Dice So Nice, con Maelstrom, obstáculos y Niebla Espesa.
- **La magia:** hechizos y rituales con sus sacrificios, magia prohibida de la Logia, maldición y Camino de Niebla.
- **Para los jugadores:** creación guiada con los ocho libros de personaje, avances, macros y tarjeta X anónima.
- **Para la Voz Tenebrosa:** Maelstrom en pantalla y un diario con capítulos, amenaza en juego, giros y los puntos débiles de cada personaje.
- **Compendios:** 48 acciones, 13 artes, 34 amenazas, 17 lugares, el relato «Noche de cuervos», tablas y pantalla, con la página del manual.
- **ID:** `raven`
- **Manifiesto:**
  ```
  https://github.com/elfonochasis/foundryvtt_raven/releases/latest/download/system.json
  ```
- **Enlaces:** [Repositorio](https://github.com/elfonochasis/foundryvtt_raven) · [Documentación](https://github.com/elfonochasis/foundryvtt_raven#readme) · [Versiones](https://github.com/elfonochasis/foundryvtt_raven/releases) · [Incidencias](https://github.com/elfonochasis/foundryvtt_raven/issues)
- **Licencia:** código bajo MIT. *Raven* es de Daniel P. Espinosa y Shadowlands Ediciones. Proyecto de aficionados, gratuito y sin relación con la editorial.

<sub>[↑ Volver al catálogo](#catálogo)</sub>

---

# Módulos

## Adventure Forge · Forja de Aventuras

<p align="center"><img src="https://raw.githubusercontent.com/elfonochasis/foundryvtt_modulo_adventureforge/main/docs/screenshots/panel-inicio.webp" alt="Panel del GM con el tema Heroes: pestaña Inicio" width="720"></p>
<p align="center"><img src="https://raw.githubusercontent.com/elfonochasis/foundryvtt_modulo_adventureforge/main/docs/screenshots/buscador-rapido.webp" alt="Buscador rápido" width="355"> <img src="https://raw.githubusercontent.com/elfonochasis/foundryvtt_modulo_adventureforge/main/docs/screenshots/dungeons.webp" alt="Mazmorras generadas" width="355"></p>

[![Versión](https://img.shields.io/github/v/release/elfonochasis/foundryvtt_modulo_adventureforge?label=versi%C3%B3n&color=2b6cb0)](https://github.com/elfonochasis/foundryvtt_modulo_adventureforge/releases/latest) [![Foundry](https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fraw.githubusercontent.com%2Felfonochasis%2Ffoundryvtt_modulo_adventureforge%2Fmain%2Fmodule.json&query=%24.compatibility.verified&label=Foundry&prefix=v&color=ff6400)](https://github.com/elfonochasis/foundryvtt_modulo_adventureforge) [![Descargas](https://img.shields.io/github/downloads/elfonochasis/foundryvtt_modulo_adventureforge/total?label=descargas&color=4c9a2a)](https://github.com/elfonochasis/foundryvtt_modulo_adventureforge/releases) [![Último cambio](https://img.shields.io/github/last-commit/elfonochasis/foundryvtt_modulo_adventureforge?label=%C3%BAltimo%20cambio)](https://github.com/elfonochasis/foundryvtt_modulo_adventureforge/commits) [![Incidencias](https://img.shields.io/github/issues/elfonochasis/foundryvtt_modulo_adventureforge?label=incidencias)](https://github.com/elfonochasis/foundryvtt_modulo_adventureforge/issues)

Módulo para **cualquier sistema** que añade todo lo que rodea a la aventura: lo que se compra, lo que se encuentra, lo que se encarga y lo que pasa en el mundo mientras tanto, hasta llevar un reino entero con sus ciudades, su corte y sus ejércitos. Cada parte se activa o desactiva por separado y lo desactivado no carga nada. Trae adaptadores nativos para D&D 5e, Pathfinder 2e, La Marca del Este, Vieja Escuela e Hitos, que leen el dinero, los precios, la XP y las tiradas de cada sistema; con cualquier otro funciona mediante el adaptador genérico.

- **Misiones:** estados, objetivos con contador y disparadores automáticos, cadenas, desenlaces con recompensas propias, plazos en días de juego, marcadores «!» y «?» sobre quien la encarga, rastreador y tablón de anuncios.
- **Tiendas:** carrito, trueque, servicios, encargos, regateo, precios según reputación, eventos y región del mercado, horario y reabastecimiento automático.
- **Contenedores y botín:** cerraduras, trampas, mímicos, objetos ocultos, cadáveres saqueables, alijo del grupo y reparto (incluido necesidad/codicia); tablas con pesos, condiciones, simulador y presupuesto de botín.
- **Reinos y guerra:** mapas de territorios al estilo 4X con ciudades, adyacencia, influencia y amenazas; corte con cargos, malestar y sucesos; ejércitos que se reclutan, mantienen y marchan, simulador de batallas, asedios, estratagemas y edictos.
- **Exploración y viajes:** niebla de guerra, lugares de interés, transportes, perderse, persecuciones, viento en el mar y mapas del mundo listos (La Marca del Este y la Costa de la Espada) o convertidos desde un mapa propio.
- **Mundo vivo:** el mundo se mueve solo entre sesiones, con acontecimientos del mundo, del grupo y de cada personaje, economía simulada por mercados, relojes de facción, construcción de dominios, familias y redes de influencia.
- **Artesanía y oficios:** recolección, despiece de criaturas, proyectos de artesanía con materiales y calidad, herrería, cocina, alquimia por esencias, venenos, gremios y desgaste del equipo.
- **Tiempo y recursos:** calendarios personalizados con eventos y plazos, barra flotante con fecha, lunas y recursos, y recursos por personaje, grupo, facción o mundo con historial y deshacer.
- **Más:** banco, actividades entre aventuras, rumores, facciones, relaciones con PNJ, compañeros animales, vasallos y veteranos, tabernas y maldiciones, correo, logros, resumen de sesión, tutoriales con ejemplos que se cargan de un clic y buscador rápido (`Mayús+K`).
- **Para desarrolladores:** API pública, hooks cancelables, adaptadores propios, temas visuales y plantillas sustituibles.
- **Requisitos:** hace falta un GM conectado, porque es quien valida las acciones de los jugadores.
- **ID:** `adventure-forge`
- **Manifiesto:**
  ```
  https://github.com/elfonochasis/foundryvtt_modulo_adventureforge/releases/latest/download/module.json
  ```
- **Enlaces:** [Repositorio](https://github.com/elfonochasis/foundryvtt_modulo_adventureforge) · [Documentación y guías](https://github.com/elfonochasis/foundryvtt_modulo_adventureforge#readme) · [Versiones](https://github.com/elfonochasis/foundryvtt_modulo_adventureforge/releases) · [Incidencias](https://github.com/elfonochasis/foundryvtt_modulo_adventureforge/issues)

<sub>[↑ Volver al catálogo](#catálogo)</sub>

---

## Soporte y comunidad

Cada sistema y módulo trae dentro de Foundry un apartado **Soporte y otros sistemas**, en *Configurar ajustes* y en la pestaña de ajustes de la barra lateral. Desde ahí puedes:

- **Informar de un error:** abre una incidencia en el repositorio con las versiones, los módulos activos y los últimos errores de la consola ya rellenados, o copia ese diagnóstico para enviarlo por correo a [elfonochasis@gmail.com](mailto:elfonochasis@gmail.com).
- **Descubrir más sistemas y módulos:** el catálogo completo, con lo que ya tienes instalado marcado y el manifiesto listo para copiar.
- **Apoyar el proyecto** en Ko-fi.

Dudas y comentarios también en el [servidor de Discord de Foundry VTT en español](https://discord.com/invite/BpAn2DE3cq).

## Apoya el proyecto

Todo esto lo hago en ratos libres y es gratis. Si te resulta útil y quieres invitarme a un café, puedes hacerlo en [Ko-fi](https://ko-fi.com/elfonochasis):

[![ko-fi](https://ko-fi.com/img/githubbutton_sm.svg)](https://ko-fi.com/B0B83H7BQ)

## Aviso

Son proyectos de aficionado, gratuitos y sin ánimo de lucro. **La Marca del Este, Hardboiled y CdB Engine · Walküre · Peacemaker son sistemas oficiales**, publicados con la autorización expresa de su editorial; **el resto son no oficiales**. Los juegos, sus textos, nombres, ambientaciones, ilustraciones y logotipos pertenecen a sus autores y editoriales, y para jugar necesitas los manuales correspondientes. Cada sistema lo recuerda al iniciar un mundo.
