# Setup react and react-router

The app will be a SPA built with React, Typescript and Vite:

```bash
bun create vite app --template react-ts
mv app/* .
bun add react-router-dom
bun add pocketbase
bun add zustand

bun run dev
```

Add tailwind:

```bash
bun add -d tailwindcss @tailwindcss/vite
```
