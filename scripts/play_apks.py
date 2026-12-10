"""APK de descarga directa del portfolio: lista las versiones de cada app en Play y descarga el APK universal
firmado por Google Play (la misma firma que la versión de la tienda), que es el que va en la release "apks".

uso: python scripts/play_apks.py <clave.json> list
     python scripts/play_apks.py <clave.json> get <paquete> <versionCode> <salida.apk>
     python scripts/play_apks.py <clave.json> sync <carpeta> [--upload] [app ...]

sync: el historial de versiones de la web. En la release "apks" va cada versión subida a Play como
<app>-v<versionName>-<versionCode>.apk (el desplegable «Otras versiones» de la web las lee de ahí con la API de GitHub)
y la última publicada en una pista (producción o prueba) también como <app>.apk (el botón principal; su etiqueta
dice la versión). Sin --upload solo baja a <carpeta> lo que falta y dice qué haría; con --upload, además lo sube
(gh con la cuenta ikerlorente11: GH_TOKEN=$(gh auth token -u ikerlorente11)). El versionName se lee del APK con
aapt2 (Android SDK build-tools; AAPT2=<ruta> si no está en el sitio de siempre).
(<clave.json>: la cuenta de servicio de Play, p. ej. ../counters/credentials/play-service-account.json; necesita requests y cryptography)
"""
import base64, glob, json, os, re, subprocess, sys, time
import requests
from cryptography.hazmat.primitives import hashes, serialization
from cryptography.hazmat.primitives.asymmetric import padding

API = "https://androidpublisher.googleapis.com/androidpublisher/v3/applications"
PKGS = ["counters", "worca", "retobox", "liftlog", "isaacguide", "estanteria", "puntero", "reproductor"]


def token(keyfile):
    k = json.load(open(keyfile, encoding="utf-8"))
    b64 = lambda b: base64.urlsafe_b64encode(b).rstrip(b"=")
    now = int(time.time())
    head = b64(json.dumps({"alg": "RS256", "typ": "JWT"}).encode())
    claims = b64(json.dumps({"iss": k["client_email"], "scope": "https://www.googleapis.com/auth/androidpublisher",
                             "aud": k["token_uri"], "iat": now, "exp": now + 3600}).encode())
    priv = serialization.load_pem_private_key(k["private_key"].encode(), None)
    sig = b64(priv.sign(head + b"." + claims, padding.PKCS1v15(), hashes.SHA256()))
    r = requests.post(k["token_uri"], data={"grant_type": "urn:ietf:params:oauth:grant-type:jwt-bearer",
                                             "assertion": (head + b"." + claims + b"." + sig).decode()})
    r.raise_for_status()
    return r.json()["access_token"]


REPO = "ikerlorente11/iker_portfolio"
RELEASE = "apks"


def download(s, pkg, vc, out):
    """El APK universal firmado por Google Play de una versión (versionCode) a <out>."""
    r = s.get(f"{API}/{pkg}/generatedApks/{vc}")
    r.raise_for_status()
    uni = [g["generatedUniversalApk"] for g in r.json().get("generatedApks", []) if "generatedUniversalApk" in g]
    if not uni:
        raise RuntimeError(f"{pkg} {vc}: sin APK universal")
    r = s.get(f"{API}/{pkg}/generatedApks/{vc}/downloads/{uni[0]['downloadId']}:download", params={"alt": "media"}, stream=True)
    r.raise_for_status()
    with open(out + ".part", "wb") as f:
        for c in r.iter_content(1 << 20):
            f.write(c)
    os.replace(out + ".part", out)


def aapt2():
    if os.environ.get("AAPT2"):
        return os.environ["AAPT2"]
    sdk = os.environ.get("ANDROID_HOME") or os.path.join(os.environ.get("LOCALAPPDATA", ""), "Android", "Sdk")
    found = sorted(glob.glob(os.path.join(sdk, "build-tools", "*", "aapt2*")))
    if not found:
        raise RuntimeError("no encuentro aapt2: pon AAPT2=<ruta>")
    return found[-1]


def version_name(apk):
    out = subprocess.run([aapt2(), "dump", "badging", apk], capture_output=True, text=True).stdout
    m = re.search(r"versionName='([^']+)'", out)
    if not m:
        raise RuntimeError(f"{apk}: sin versionName")
    return m.group(1)


def gh(*args):
    return subprocess.run(["gh", *args], check=True, capture_output=True, text=True).stdout


def released_assets():
    """Los archivos de la release "apks": nombre → etiqueta."""
    data = json.loads(gh("api", f"repos/{REPO}/releases/tags/{RELEASE}"))
    return {a["name"]: a.get("label") or "" for a in data["assets"]}


def plays(s, pkg):
    """Las versiones de una app en Play: todos los versionCode subidos y el más alto publicado en una pista."""
    r = s.post(f"{API}/{pkg}/edits")
    r.raise_for_status()
    eid = r.json()["id"]
    try:
        codes = sorted(b["versionCode"] for b in s.get(f"{API}/{pkg}/edits/{eid}/bundles").json().get("bundles", []))
        tracks = s.get(f"{API}/{pkg}/edits/{eid}/tracks").json().get("tracks", [])
    finally:
        s.delete(f"{API}/{pkg}/edits/{eid}")
    live = [int(vc) for t in tracks for rel in t.get("releases", []) if rel.get("status") in ("completed", "inProgress")
            for vc in rel.get("versionCodes", [])]
    return codes, max(live) if live else None


def sync(s, folder, upload, apps):
    os.makedirs(folder, exist_ok=True)
    assets = released_assets()
    for app in apps or PKGS:
        pkg = f"com.ikerlorente11.{app}"
        codes, latest = plays(s, pkg)
        have = {int(m.group(1)): n for n in assets if (m := re.fullmatch(rf"{re.escape(app)}-v.+-(\d+)\.apk", n))}
        files = {}
        for vc in codes:
            if vc in have:
                continue
            got = glob.glob(os.path.join(folder, f"{app}-v*-{vc}.apk"))
            if not got:
                tmp = os.path.join(folder, f"{app}-{vc}.apk")
                print(f"{app} {vc}: bajando de Play...", flush=True)
                download(s, pkg, vc, tmp)
                name = os.path.join(folder, f"{app}-v{version_name(tmp)}-{vc}.apk")
                os.replace(tmp, name)
                got = [name]
            files[vc] = got[0]
            print(f"{app} {vc}: {os.path.basename(got[0])} {'sube' if upload else 'falta subir'}")
        if upload and files:
            for vc, f in sorted(files.items()):
                gh("release", "upload", RELEASE, f"{f}#{label(f)}", "--clobber", "-R", REPO)
                have[vc] = os.path.basename(f)
        # el botón principal: la última publicada, como <app>.apk (su etiqueta dice cuál es)
        if latest is None or latest not in have and latest not in files:
            print(f"{app}: sin versión publicada en una pista que esté en la release"); continue
        want = label(have.get(latest) or files[latest])
        if assets.get(f"{app}.apk") == want:
            print(f"{app}.apk: ya es la {want}"); continue
        print(f"{app}.apk: pasa a ser la {want} (antes: {assets.get(f'{app}.apk') or 'sin etiqueta'})")
        if upload:
            src = files.get(latest)
            if not src:
                src = os.path.join(folder, have[latest])
                if not os.path.exists(src):
                    gh("release", "download", RELEASE, "-p", have[latest], "-D", folder, "--clobber", "-R", REPO)
            fixed = os.path.join(folder, f"{app}.apk")
            with open(src, "rb") as a, open(fixed, "wb") as b:
                b.write(a.read())
            gh("release", "upload", RELEASE, f"{fixed}#{want}", "--clobber", "-R", REPO)


def label(path):
    """«1.2.0 (16)» de <app>-v1.2.0-16.apk"""
    m = re.fullmatch(r".+?-v(.+)-(\d+)\.apk", os.path.basename(path))
    return f"{m.group(1)} ({m.group(2)})"


def main():
    s = requests.Session()
    s.headers["Authorization"] = "Bearer " + token(sys.argv[1])
    if sys.argv[2] == "sync":
        rest = sys.argv[4:]
        sync(s, sys.argv[3], "--upload" in rest, [a for a in rest if a != "--upload"])
        return
    if sys.argv[2] == "list":
        for p in PKGS:
            pkg = f"com.ikerlorente11.{p}"
            r = s.post(f"{API}/{pkg}/edits")
            if not r.ok:
                print(pkg, "SIN ACCESO", r.status_code, r.text[:150]); continue
            eid = r.json()["id"]
            tracks = s.get(f"{API}/{pkg}/edits/{eid}/tracks").json().get("tracks", [])
            s.delete(f"{API}/{pkg}/edits/{eid}")
            for t in tracks:
                for rel in t.get("releases", []):
                    print(pkg, t["track"], rel.get("status"), rel.get("name"), rel.get("versionCodes"))
            if not tracks:
                print(pkg, "sin tracks")
    else:
        pkg, vc, out = sys.argv[3], sys.argv[4], sys.argv[5]
        r = s.get(f"{API}/{pkg}/generatedApks/{vc}")
        r.raise_for_status()
        data = r.json()
        uni = [g["generatedUniversalApk"] for g in data.get("generatedApks", []) if "generatedUniversalApk" in g]
        if not uni:
            print("sin APK universal:", json.dumps(data)[:400]); sys.exit(1)
        did = uni[0]["downloadId"]
        r = s.get(f"{API}/{pkg}/generatedApks/{vc}/downloads/{did}:download", params={"alt": "media"}, stream=True)
        r.raise_for_status()
        with open(out, "wb") as f:
            for c in r.iter_content(1 << 20):
                f.write(c)
        print("ok", out)


if __name__ == "__main__":
    main()
