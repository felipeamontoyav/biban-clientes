# Biban · Clientes

Repositorio principal de Biban.co: **todos los proyectos de clientes, agrupados por cliente**.
Se trabaja en modo conversacional: Claude escribe, prueba y publica; cada proyecto se despliega solo en el hosting de su cliente.

## Clientes y proyectos
| Cliente | Proyecto | Carpeta | Staging | Producción | Estado |
|---|---|---|---|---|---|
| Hotel Roseliere | Sitio web de reservas directas | `clientes/hotel-roseliere/roseliere-web` | https://nuevo.hotelroseliere.com | https://hotelroseliere.com (WordPress hasta el lanzamiento) | 🟡 En construcción |
| Hotel Roseliere | Vértigo Rooftop | `clientes/hotel-roseliere/vertigo-web` | – | vertigorooftop.co | ⚪ Por iniciar |
| LimoStarNY | – | `clientes/limostarny/` | – | – | ⚪ Por migrar |
| Ecocrea | – | `clientes/ecocrea/` | – | – | ⚪ Por migrar |

## Estructura
```
biban-clientes/
├── README.md                 ← este índice
├── _estandares/              ← cómo trabaja Biban (deploy, medición, SEO, lanzamiento)
├── _plantillas/              ← bases para arrancar proyectos nuevos
├── clientes/
│   └── <cliente>/
│       ├── CLAUDE.md         ← cerebro del cliente: entrada para cualquier IA
│       ├── cerebro/          ← archivos del cerebro (negocio, marca, medición, SEO…)
│       └── <cliente>-<tipo>/ ← cada sitio o app del cliente
└── .github/workflows/
    └── <proyecto>.yml        ← build y deploy de cada proyecto (solo cuando cambia su carpeta)
```

## Reglas
- Ramas: `develop` (staging) y `main` (producción). Ramas de deploy generadas: `deploy/<proyecto>-staging` y `deploy/<proyecto>-production`.
- Las credenciales **nunca** entran al repo: viven en el servidor del cliente, fuera de la carpeta pública.
- Todo proyecto nuevo arranca desde `_plantillas/` y con su cerebro en `clientes/<cliente>/`.
- Ver `_estandares/README.md` antes de crear un proyecto o lanzar a producción.
