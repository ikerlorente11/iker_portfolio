import type { Locale } from "./index";

// Las descargas con historial de versiones: el botón baja la última (un enlace fijo, sin JavaScript) y su flecha
// despliega las demás, que el navegador pide a la API de GitHub al abrirla. Así una versión nueva sale sola en la web.
//   - APK: la release "apks" de este repo; cada versión es <app>-v<versionName>-<versionCode>.apk y la última
//     publicada también <app>.apk (scripts/play_apks.py sync).
//   - Windows: las releases de pc-toolkit con la etiqueta de la app (<app>-v<versión>, instalador *setup.exe; PC
//     Toolkit: v<versión>, PCToolkit-Setup.exe). El enlace fijo de la última es la release "descargas" (la CI de
//     pc-toolkit copia ahí cada instalador con nombre fijo) o, para PC Toolkit, releases/latest.
//   - Linux: el AppImage de esas mismas releases (El Archivador y Partidas) y, como enlace fijo, <App>.AppImage en
//     "descargas".

export type VersionSource = { kind: "apk"; app: string } | { kind: "windows" | "linux"; tag: string };

const DESKTOP: Record<string, string> = { LaEstanteria: "estanteria", ElPuntero: "puntero", ElReproductor: "reproductor", ElArchivador: "archivador", Partidas: "partidas" };

/** De qué lista salen las demás versiones de una descarga, por su enlace (null: no tiene). */
export function versionsOf(href: string): VersionSource | null {
    const apk = href.match(/\/iker_portfolio\/releases\/download\/apks\/([a-z0-9-]+)\.apk$/);
    if (apk) return { kind: "apk", app: apk[1] };
    const app = href.match(/\/pc-toolkit\/releases\/download\/descargas\/([A-Za-z]+)-Setup\.exe$/);
    if (app && DESKTOP[app[1]]) return { kind: "windows", tag: `${DESKTOP[app[1]]}-v` };
    const linux = href.match(/\/pc-toolkit\/releases\/download\/descargas\/([A-Za-z]+)\.AppImage$/);
    if (linux && DESKTOP[linux[1]]) return { kind: "linux", tag: `${DESKTOP[linux[1]]}-v` };
    if (/\/pc-toolkit\/releases\/latest\/download\/PCToolkit-Setup\.exe$/.test(href)) return { kind: "windows", tag: "v" };
    return null;
}

export const downloadUi: Record<Locale, { other: string; loading: string; error: string; all: string; latest: string }> = {
    es: {
        other: "Otras versiones",
        loading: "Cargando versiones…",
        error: "No se ha podido cargar la lista de versiones.",
        all: "Ver todas en GitHub",
        latest: "última",
    },
    en: {
        other: "Other versions",
        loading: "Loading versions…",
        error: "The list of versions could not be loaded.",
        all: "See them all on GitHub",
        latest: "latest",
    },
    eu: {
        other: "Beste bertsio batzuk",
        loading: "Bertsioak kargatzen…",
        error: "Ezin izan da bertsioen zerrenda kargatu.",
        all: "Denak GitHuben ikusi",
        latest: "azkena",
    },
};
