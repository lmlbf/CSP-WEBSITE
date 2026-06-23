# CSP Group Premium

Version moderna y premium de la web de CSP Group, manteniendo la identidad original:
logo, naranja corporativo, azul profundo, lema "Gestionamos su seguridad" y portfolio de servicios.

## Desarrollo local

```bash
npm install
npm run dev
```

Abre `http://localhost:3000`.

## Build

```bash
npm run build
```

## Subir a Vercel

1. Sube esta carpeta a un repositorio de GitHub, GitLab o Bitbucket.
2. En Vercel, crea un nuevo proyecto e importa ese repositorio.
3. Vercel detectara Next.js automaticamente.
4. No hace falta configurar variables de entorno.
5. Cuando este desplegado, asigna tu dominio desde la seccion Domains de Vercel.

Scripts incluidos:

- `npm run dev`: entorno local.
- `npm run build`: build de produccion.
- `npm run start`: arranque de produccion despues del build.
- `npm run lint`: revision de codigo.
