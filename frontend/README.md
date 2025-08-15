# Welcome to React Router!

A modern, production-ready template for building full-stack React applications using React Router.

[![Open in StackBlitz](https://developer.stackblitz.com/img/open_in_stackblitz.svg)](https://stackblitz.com/github/remix-run/react-router-templates/tree/main/default)

## Features

- 🚀 Server-side rendering
- ⚡️ Hot Module Replacement (HMR)
- 📦 Asset bundling and optimization
- 🔄 Data loading and mutations
- 🔒 TypeScript by default
- 🎉 TailwindCSS for styling
- 📖 [React Router docs](https://reactrouter.com/)

## Getting Started

### Installation

Install the dependencies:

```bash
npm install
```

### Development

Start the development server with HMR:

```bash
npm run dev
```

Your application will be available at `http://localhost:5173`.

## Building for Production

Create a production build:

```bash
npm run build
```

## Deployment

### Docker Deployment

To build and run using Docker:

```bash
docker build -t my-app .

# Run the container
docker run -p 3000:3000 my-app
```

The containerized application can be deployed to any platform that supports Docker, including:

- AWS ECS
- Google Cloud Run
- Azure Container Apps
- Digital Ocean App Platform
- Fly.io
- Railway

### DIY Deployment

If you're familiar with deploying Node applications, the built-in app server is production-ready.

Make sure to deploy the output of `npm run build`

```
├── package.json
├── package-lock.json (or pnpm-lock.yaml, or bun.lockb)
├── build/
│   ├── client/    # Static assets
│   └── server/    # Server-side code
```

---

## Styling

* **Framework**: Menggunakan **Tailwind CSS v4**.
* **Theming**: Mendukung design token melalui *global CSS variables*.
* **UI Components**: Berbasis **shadcn**, tetap fleksibel untuk dimodifikasi sesuai kebutuhan.

---

## Routing

Boilerplate ini menggunakan sistem *file-based routing* mirip Next.js, tetapi lebih fleksibel dan dapat dikustomisasi prefix-nya.

### Folder yang diabaikan sebagai routing

Secara default, folder tidak akan dijadikan routing jika:

* Menggunakan prefix:

  ```text
  _namafolder
  (namafolder)
  ```
* Atau diatur secara eksplisit pada konfigurasi manual grouping:
  [Lihat konfigurasi lengkap](./frontend/src/routes.ts)

```ts
const manualGrouping = ["public", "protected"];
const prefixIgnored = "_";
const prefixNotFound = "404";
const prefixGrouping = {
  start: "(",
  end: ")",
};
```

### Aturan File

* **`layout.tsx`** → dijadikan *layout* untuk semua routing di dalam folder tersebut.
* **`page.tsx`** → dijadikan *route* utama untuk folder tersebut.
* **File selain `page` dan `layout`** → nama file akan menjadi bagian path routing.

> **Rekomendasi:** Gunakan nama file `page.tsx` untuk semua rute agar lebih stabil dan mudah diprediksi.

---

### Contoh Struktur Routing

```
└── 📁app
    └── 📁_components
        └── 📁ui
            ├── dropdown.tsx
        └── 📁welcome
            ├── logo-dark.svg
            ├── logo-light.svg
            ├── welcome.tsx
    └── 📁protected
        └── 📁employee
            └── 📁[id]
                └── 📁update
                    ├── page.tsx
                ├── page.tsx
            ├── layout.tsx
            ├── page.tsx
        └── 📁user
            ├── layout.tsx
            ├── page.tsx
        ├── logout.tsx
    └── 📁public
        └── 📁auth
            └── 📁login
                ├── page.tsx
            ├── layout.tsx
    ├── _404.tsx
    ├── 403.tsx
    ├── home.tsx
    └── layout.tsx
```

---
