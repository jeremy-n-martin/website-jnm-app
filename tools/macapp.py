"""Paquets macOS exportés par Godot depuis Windows : contrôle et réparation, sans Mac.

Pourquoi : un « é » s'écrit de deux façons (NFC ou NFD). En décompressant, le Mac passe de l'une à l'autre ; le
fichier « Resources/Florilège.pck » n'est alors plus celui du sceau, et macOS dit « endommagé », sans recours.
Remède : rien que de l'ASCII à l'intérieur de l'app (exécutable et .pck), puis sceau recalculé. Le contenu du jeu ne
change pas d'un octet, et le nom affiché (CFBundleName, nom du .app) garde ses accents.
Second cas : des droits cochés à l'export (JIT…) sont mal encodés par Godot, et macOS 26 tue le jeu au lancement.
Un jeu en GDScript n'en a pas besoin : la réparation les vide, comme dans les autres jeux.

    python macapp.py controle <zip> [...]      code 1 si une app serait refusée
    python macapp.py repare <zip> <zip neuf>   n'écrit rien s'il n'y a rien à réparer
"""
import hashlib, os, plistlib, struct, sys, unicodedata, zipfile

HACHAGES = {1: hashlib.sha1, 2: hashlib.sha256}


def ascii_(nom):
    s = ''.join(c for c in unicodedata.normalize('NFKD', nom.replace('œ', 'oe').replace('Œ', 'OE').replace('æ', 'ae').replace('’', "'"))
                if not unicodedata.combining(c))
    return ''.join(c if c.isascii() else '-' for c in s)


def architectures(b):
    """(début, taille) de chaque architecture de l'exécutable."""
    if b[:4] == b'\xca\xfe\xba\xbe':
        for i in range(struct.unpack('>I', b[4:8])[0]):
            yield struct.unpack('>5I', b[8 + 20 * i:28 + 20 * i])[2:4]
    else:
        yield 0, len(b)


def signature(b, debut):
    """(position, [(type, position du bloc, taille)]) de la signature d'une architecture, ou None."""
    p = debut + 32
    for _ in range(struct.unpack('<I', b[debut + 16:debut + 20])[0]):
        cmd, taille = struct.unpack('<II', b[p:p + 8])
        if cmd == 0x1d:
            s = debut + struct.unpack('<I', b[p + 8:p + 12])[0]
            blocs = [struct.unpack('>II', b[s + 12 + 8 * i:s + 20 + 8 * i]) for i in range(struct.unpack('>I', b[s + 8:s + 12])[0])]
            return s, [(t, s + q, struct.unpack('>I', b[s + q + 4:s + q + 8])[0]) for t, q in blocs]
        p += taille
    return None


def repertoires(b, blocs):
    """Chaque CodeDirectory : position des empreintes, nombre d'emplacements spéciaux et de pages, etc."""
    for _, p, _ in blocs:
        if b[p:p + 4] == b'\xfa\xde\x0c\x02':
            ho, _, ns, nc, lim, hs, ht, _, ps = struct.unpack('>5I4B', b[p + 16:p + 40])
            yield dict(h=p + ho, ns=ns, nc=nc, lim=lim, hs=hs, H=HACHAGES[ht], page=1 << ps)


def lire(chemin):
    z = zipfile.ZipFile(chemin)
    infos = [i for i in z.infolist() if not i.is_dir()]
    app = infos[0].filename.split('/')[0]
    return z, app, {i.filename[len(app) + 1:]: i for i in infos}


DROITS_VIDES = b'<?xml version="1.0" encoding="UTF-8"?>\n<plist version="1.0">\n<dict>\n</dict>\n</plist>\n'


def droits_casses(b):
    """Vrai si les droits (bloc 7) ne sont pas vides : Godot écrit alors un DER que macOS 26 refuse."""
    return any(t == 7 and b[p + 8:p + n] != b'1\0' for debut, _ in architectures(b) for t, p, n in (signature(b, debut) or (0, []))[1])


def controle(chemin):
    z, app, f = lire(chemin)
    pb = []
    if not app.endswith('.app') or 'Contents/Info.plist' not in f:
        return ['le zip ne contient pas de .app']
    info = z.read(f['Contents/Info.plist'])
    exe = 'Contents/MacOS/' + plistlib.loads(info)['CFBundleExecutable']
    pb += [f'nom accentué dans l’app : {n}' for n in f if not n.isascii()]
    if exe not in f:
        return pb + [f'exécutable absent : {exe}']
    if not (f[exe].external_attr >> 16) & 0o111:
        pb.append('exécutable sans droit de lancement')
    if 'Contents/_CodeSignature/CodeResources' not in f:
        return pb + ['app non signée']
    sceau = z.read(f['Contents/_CodeSignature/CodeResources'])
    scelles = plistlib.loads(sceau)['files2']
    for n, v in scelles.items():
        if 'Contents/' + n not in f:
            pb.append('scellé mais absent : ' + n)
        elif isinstance(v, dict) and 'hash2' in v:
            with z.open(f['Contents/' + n]) as o:
                if hashlib.file_digest(o, 'sha256').digest() != v['hash2']:
                    pb.append('empreinte fausse : ' + n)
    hors = (exe, 'Contents/Info.plist', 'Contents/PkgInfo')
    pb += ['non scellé : ' + n for n in f if n not in hors and '/_CodeSignature/' not in n and n[9:] not in scelles]
    b = z.read(f[exe])
    if droits_casses(b):
        pb.append('droits mal encodés (refusés par macOS 26)')
    for debut, _ in architectures(b):
        s = signature(b, debut)
        if not s:
            pb.append('architecture non signée')
            continue
        bloc = {t: b[p:p + n] for t, p, n in s[1]}
        sources = {1: info, 2: bloc.get(2), 3: sceau, 5: bloc.get(5), 7: bloc.get(7)}
        cds = list(repertoires(b, s[1]))
        if not any(d['hs'] == 32 for d in cds):
            pb.append('signature sans SHA-256')
        for d in cds:
            pages = memoryview(b)[debut:debut + d['lim']]
            if any(d['H'](pages[i * d['page']:(i + 1) * d['page']]).digest() != b[d['h'] + i * d['hs']:d['h'] + (i + 1) * d['hs']] for i in range(d['nc'])):
                pb.append('code modifié après signature')
            for n in range(1, d['ns'] + 1):
                e = b[d['h'] - n * d['hs']:d['h'] - (n - 1) * d['hs']]
                if any(e) and (sources.get(n) is None or d['H'](sources[n]).digest() != e):
                    pb.append(f'sceau {n} faux')
    return pb


def repare(entree, sortie):
    """Renomme en ASCII l'intérieur de l'app, vide les droits mal encodés et recalcule le sceau. Renvoie les changements."""
    z, app, f = lire(entree)
    noms = {n: ascii_(n) for n in f}
    changes = {a: b for a, b in noms.items() if a != b}
    info = z.read(f['Contents/Info.plist'])
    exe = 'Contents/MacOS/' + plistlib.loads(info)['CFBundleExecutable']
    b = bytearray(z.read(f[exe]))
    droits = droits_casses(b)
    if not changes and not droits:
        return {}
    if len(set(noms.values())) != len(noms):
        raise SystemExit('deux fichiers auraient le même nom sans accents')
    info = plistlib.loads(info)
    info['CFBundleExecutable'] = ascii_(info['CFBundleExecutable'])
    info = plistlib.dumps(info)
    sceau = plistlib.loads(z.read(f['Contents/_CodeSignature/CodeResources']))
    for k in ('files', 'files2'):
        sceau[k] = {ascii_(n): v for n, v in sceau[k].items()}
    sceau = plistlib.dumps(sceau)
    for debut, _ in architectures(b):
        blocs = signature(b, debut)[1]
        sources = [(1, info), (3, sceau)]
        for t, p, n in blocs if droits else []:
            if t == 5:    # même longueur : le texte vide est complété par des espaces
                b[p + 8:p + n] = DROITS_VIDES.ljust(n - 8)
                sources.append((5, bytes(b[p:p + n])))
            elif t == 7:  # DER d'une liste vide, le reste du bloc est mis à zéro
                b[p + 4:p + n] = (struct.pack('>I', 10) + b'1\0').ljust(n - 4, b'\0')
                sources.append((7, bytes(b[p:p + 10])))
        for d in repertoires(b, blocs):
            for n, source in sources:
                b[d['h'] - n * d['hs']:d['h'] - (n - 1) * d['hs']] = d['H'](source).digest()
    neufs = {'Contents/Info.plist': info, 'Contents/_CodeSignature/CodeResources': sceau, exe: bytes(b)}
    tmp = sortie + '.tmp'
    with zipfile.ZipFile(tmp, 'w', zipfile.ZIP_DEFLATED, compresslevel=6) as s:
        for n, i in f.items():
            j = zipfile.ZipInfo(f'{app}/{noms[n]}', i.date_time)
            j.external_attr, j.create_system, j.compress_type = i.external_attr, 3, i.compress_type
            j.file_size = i.file_size
            if n in neufs:
                s.writestr(j, neufs[n], compresslevel=6)
            else:
                with z.open(i) as o, s.open(j, 'w') as d:
                    while c := o.read(1 << 20):
                        d.write(c)
    z.close()
    reste = controle(tmp)
    if reste:
        os.remove(tmp)
        raise SystemExit('réparation refusée : ' + ' | '.join(reste))
    os.replace(tmp, sortie)
    if droits:
        changes['droits mal encodés'] = 'droits vides'
    return changes


if __name__ == '__main__':
    sys.stdout.reconfigure(encoding='utf-8')
    if len(sys.argv) == 4 and sys.argv[1] == 'repare':
        c = repare(sys.argv[2], sys.argv[3])
        print('\n'.join(f'{a} -> {b}' for a, b in c.items()) or 'rien à réparer')
    elif len(sys.argv) > 2 and sys.argv[1] == 'controle':
        mauvais = 0
        for p in sys.argv[2:]:
            pb = controle(p)
            mauvais += bool(pb)
            print('REFUSÉ' if pb else 'ok', os.path.basename(p), *pb, sep=' | ')
        sys.exit(1 if mauvais else 0)
    else:
        raise SystemExit(__doc__)
