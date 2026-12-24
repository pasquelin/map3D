/**
 * Génère la référence `API.md` (FR + EN) : TOUT ce qu'exportent les points d'entrée publics,
 * avec sa déclaration exacte et le guide qui en parle.
 *
 * Généré et non écrit : 168 types publics n'étaient décrits nulle part, et une liste de cette
 * taille tenue à la main dérive au premier export ajouté. `--check` échoue si elle est périmée.
 *
 * Les déclarations sortent du compilateur, commentaires retirés : la JSDoc est en français et
 * se lit dans l'éditeur ; ici seule la forme compte, identique dans les deux langues.
 *
 *   node scripts/make-api-doc.mjs [--check]
 */
import { existsSync, readFileSync, readdirSync, writeFileSync } from 'node:fs'
import { relative, resolve } from 'node:path'
import ts from 'typescript'

const root = resolve(import.meta.dirname, '..')
const depot = JSON.parse(readFileSync(resolve(root, 'repo.config.json'), 'utf8')).repo
const ENTREES = [
  ['@pasquelin/map3d', 'src/index.ts'],
  ['@pasquelin/map3d/cesium-ion', 'src/cesium-ion.ts'],
]
/** Pages qui parlent de tout : les citer comme « guide » n'orienterait personne. */
const HORS_GUIDE = new Set(['API.md', 'README.md', 'GETTING_STARTED.md', 'TROUBLESHOOTING.md'])

const TEXTES = {
  fr: {
    titre: 'Référence de l’API',
    langues: '**Français** · [English](../en/API.md) · [↑ Index](README.md)',
    intro:
      'Tout ce que le paquet exporte, avec sa déclaration TypeScript exacte. Cette page est **générée** depuis le\n' +
      'code (`pnpm api:doc`) : elle ne peut pas décrire une API qui n’existe plus.\n\n' +
      'Pour apprendre, commence par les [guides](README.md). Pour les valeurs par défaut, voir\n' +
      '[CONFIG.md](CONFIG.md), [THEME.md](THEME.md), [LABELS.md](LABELS.md) et [PROPS.md](PROPS.md).',
    entree: 'Point d’entrée',
    exports: (n) => `${n} exports`,
    nom: 'Nom',
    source: 'Source',
    guide: 'Guide',
    declarations: 'Déclarations',
    genres: { component: 'Composants', hook: 'Hooks', class: 'Classes', function: 'Fonctions', const: 'Constantes', type: 'Types' },
  },
  en: {
    titre: 'API reference',
    langues: '[Français](../fr/API.md) · **English** · [↑ Index](README.md)',
    intro:
      'Everything the package exports, with its exact TypeScript declaration. This page is **generated** from the\n' +
      'code (`pnpm api:doc`): it cannot describe an API that no longer exists.\n\n' +
      'To learn, start with the [guides](README.md). For default values, see\n' +
      '[CONFIG.md](CONFIG.md), [THEME.md](THEME.md), [LABELS.md](LABELS.md) and [PROPS.md](PROPS.md).',
    entree: 'Entry point',
    exports: (n) => `${n} exports`,
    nom: 'Name',
    source: 'Source',
    guide: 'Guide',
    declarations: 'Declarations',
    genres: { component: 'Components', hook: 'Hooks', class: 'Classes', function: 'Functions', const: 'Constants', type: 'Types' },
  },
}
const GENRES = ['component', 'hook', 'class', 'function', 'const', 'type']

const { config } = ts.readConfigFile(resolve(root, 'tsconfig.json'), ts.sys.readFile)
const { options } = ts.parseJsonConfigFileContent(config, ts.sys, root)
const program = ts.createProgram(
  ENTREES.map(([, f]) => resolve(root, f)),
  { ...options, noEmit: false, declaration: true, emitDeclarationOnly: true, removeComments: true, declarationMap: false },
)
const checker = program.getTypeChecker()

/** Déclarations émises d'un fichier source, par nom. */
const emises = new Map()
function declarationsDe(source) {
  if (emises.has(source)) return emises.get(source)
  let texte = ''
  program.emit(source, (_f, t) => (texte = t), undefined, true)
  const parNom = new Map()
  const ajouter = (nom, node) => parNom.set(nom, [...(parNom.get(nom) ?? []), node.getText(fichier)])
  const fichier = ts.createSourceFile('x.d.ts', texte, ts.ScriptTarget.Latest, true)
  for (const node of fichier.statements) {
    if (ts.isVariableStatement(node)) for (const d of node.declarationList.declarations) ajouter(d.name.getText(fichier), node)
    else if (node.name) ajouter(node.name.text, node)
  }
  emises.set(source, parNom)
  return parNom
}

/** `private` compris, une classe déclare ses membres internes : ils ne sont pas l'API. */
const sansPrive = (t) => t.replace(/^ {4}(private|protected) .*(?:\n {5,}.*)*\n(?: {4}\}.*\n)?/gm, '')
const nettoyer = (t) => sansPrive(t).replace(/^export (declare )?/gm, '').replace(/^ +/gm, (e) => ' '.repeat(e.length / 2))

function genreDe(nom, symbole, declaration) {
  if (!(symbole.flags & ts.SymbolFlags.Value)) return 'type'
  if (symbole.flags & ts.SymbolFlags.Class) return 'class'
  if (/^use[A-Z]/.test(nom)) return 'hook'
  const appelable = checker.getTypeOfSymbolAtLocation(symbole, declaration).getCallSignatures().length > 0
  if (appelable && /^[A-Z]/.test(nom) && declaration.getSourceFile().fileName.endsWith('.tsx')) return 'component'
  return appelable ? 'function' : 'const'
}

function lire([paquet, fichier]) {
  const module = checker.getSymbolAtLocation(program.getSourceFile(resolve(root, fichier)))
  const entrees = checker.getExportsOfModule(module).map((exporte) => {
    const symbole = exporte.flags & ts.SymbolFlags.Alias ? checker.getAliasedSymbol(exporte) : exporte
    const declaration = symbole.declarations[0]
    const source = declaration.getSourceFile()
    const nom = exporte.name
    // `export * as X` : le symbole EST un module, sa déclaration serait le fichier entier.
    const espace = ts.isSourceFile(declaration)
    const texte = espace
      ? `namespace ${nom} { ${checker.getExportsOfModule(symbole).map((s) => s.name).sort().join(', ')} }`
      : (declarationsDe(source).get(symbole.name) ?? []).join('\n')
    if (!texte) throw new Error(`Déclaration introuvable : ${nom} (${source.fileName})`)
    return { nom, genre: espace ? 'const' : genreDe(nom, symbole, declaration), source: relative(root, source.fileName), texte: nettoyer(texte) }
  })
  return { paquet, entrees: entrees.sort((a, b) => a.nom.localeCompare(b.nom, 'en')) }
}

function rendre(langue, points) {
  const t = TEXTES[langue]
  const dossier = resolve(root, 'docs', langue)
  const guides = readdirSync(dossier)
    .filter((f) => f.endsWith('.md') && !HORS_GUIDE.has(f))
    .sort()
    .map((f) => [f, readFileSync(resolve(dossier, f), 'utf8')])
  /** Le guide est la page qui cite le plus le nom : une mention en passant ne fait pas une explication. */
  const guideDe = (nom) => {
    const motif = new RegExp(`\\b${nom.replace(/\$/g, '\\$')}\\b`, 'g')
    const [page, n] = guides.map(([f, d]) => [f, (d.match(motif) ?? []).length]).reduce((a, b) => (b[1] > a[1] ? b : a))
    return n > 0 ? `[${page}](${page})` : '—'
  }
  const corps = points.map(({ paquet, entrees }) => {
    const sections = GENRES.map((genre) => [genre, entrees.filter((e) => e.genre === genre)]).filter(([, l]) => l.length > 0)
    return [
      `## ${t.entree} \`${paquet}\` — ${t.exports(entrees.length)}`,
      ...sections.map(([genre, liste]) =>
        [
          `### ${t.genres[genre]} (${liste.length})`,
          `| ${t.nom} | ${t.guide} | ${t.source} |\n|---|---|---|\n` +
            liste
              .map((e) => `| \`${e.nom}\` | ${guideDe(e.nom)} | [${e.source}](https://github.com/${depot}/blob/main/${e.source}) |`)
              .join('\n'),
          `<details>\n<summary>${t.declarations}</summary>\n\n\`\`\`ts\n${liste.map((e) => e.texte).join('\n\n')}\n\`\`\`\n\n</details>`,
        ].join('\n\n'),
      ),
    ].join('\n\n')
  })
  return `# ${t.titre}\n\n${t.langues}\n\n${t.intro}\n\n${corps.join('\n\n')}\n`
}

const points = ENTREES.map(lire)
let perime = false
for (const langue of Object.keys(TEXTES)) {
  const cible = resolve(root, 'docs', langue, 'API.md')
  const attendu = rendre(langue, points)
  if (!process.argv.includes('--check')) writeFileSync(cible, attendu)
  else if (!existsSync(cible) || readFileSync(cible, 'utf8') !== attendu) perime = true
}
if (perime) {
  console.error('API.md est périmé. Lancer `pnpm api:doc` et versionner le résultat.')
  process.exit(1)
}
console.log(`API.md (fr, en) à jour — ${points.map((p) => `${p.entrees.length} exports de ${p.paquet}`).join(', ')}.`)
