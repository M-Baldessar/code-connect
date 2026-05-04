# Plano: Página de Login (apps/web) com Atomic Design

## Contexto

O projeto code-connect precisa da página de login do produto. O alvo é o app **Vite** (`apps/web`) — confirmado pelos assets em `apps/web/public/` (`banner.png`, `github.png`, `gmail.png`).

O app está com setup mínimo: apenas `App.tsx` placeholder, CSS vanilla com variáveis, sem Tailwind, sem testes, sem roteamento. O `CLAUDE.md` exige **Tailwind exclusivamente**, **Vitest + @testing-library colocado ao lado de cada componente**, e **Atomic Design** sob `src/components/`. Portanto este plano inclui o setup dessas ferramentas.

A página de cadastro virá em seguida, reusando o **template** (mesma estrutura de duas colunas, banner diferente, formulário diferente). Toda a decomposição é feita pensando nesse reuso.

## Decisões alinhadas com o usuário

- **Fonte**: Poppins via Google Fonts (`@import` em `index.css`).
- **Roteamento**: NÃO adicionar `react-router` agora. `App.tsx` renderiza `LoginPage` diretamente. `react-router-dom` entra quando a página de cadastro for criada.
- **Escopo**: apenas UI do formulário. Sem lógica de auth real, sem validação além do `required` nativo, sem integração com backend, sem estado global.

## Setup de ferramentas

### 1. Tailwind CSS v4 (Vite)

Tailwind 4 no Vite usa o plugin `@tailwindcss/vite` (diferente do app Next que usa `@tailwindcss/postcss`) e configuração em CSS via `@theme` — sem `tailwind.config.ts`.

- Instalar: `tailwindcss@4`, `@tailwindcss/vite`.
- Editar `apps/web/vite.config.ts`: adicionar `tailwindcss()` ao array `plugins`.
- Reescrever `apps/web/src/index.css`:
  - `@import "tailwindcss";` no topo.
  - `@import` da fonte Poppins (Google Fonts).
  - Bloco `@theme` com tokens da paleta extraída do design:
    - `--color-bg-base: #1a1d1a`
    - `--color-bg-card: #232723`
    - `--color-accent: #A4F47B` (verde principal)
    - `--color-input-bg: #9b9b9b`
    - `--color-text-primary: #f5f5f5`
    - `--color-text-muted: #b8b8b8`
    - `--font-sans: "Poppins", system-ui, sans-serif`
- Remover `apps/web/src/App.css` (CSS vanilla legado do template Vite).

### 2. Vitest + Testing Library

CLAUDE.md: cada componente exige `ComponentName.test.tsx` colocado ao lado.

- Instalar: `vitest`, `@testing-library/react`, `@testing-library/jest-dom`, `@testing-library/user-event`, `jsdom`, `@types/node`.
- Estender `apps/web/vite.config.ts` com bloco `test` (`environment: "jsdom"`, `setupFiles: "./src/test/setup.ts"`, `globals: true`).
- Criar `apps/web/src/test/setup.ts` importando `@testing-library/jest-dom/vitest`.
- Adicionar script `test` em `apps/web/package.json`: `"test": "vitest"`.
- Atualizar `apps/web/tsconfig.app.json` com `"types": ["vitest/globals", "@testing-library/jest-dom"]`.

## Arquitetura — Atomic Design pensado para reuso

```
apps/web/src/
├── components/
│   ├── atoms/
│   │   ├── Button/             — primário (verde) com seta opcional via prop
│   │   ├── Input/              — text/email/password
│   │   ├── Checkbox/           — controlado
│   │   ├── Label/
│   │   └── IconButton/         — botão circular pra logos sociais
│   ├── molecules/
│   │   ├── FormField/          — Label + Input + erro opcional
│   │   ├── RememberMeRow/      — Checkbox "Lembrar-me" + link "Esqueci a senha"
│   │   ├── SocialLoginGroup/   — divisor "ou entre com outras contas" + IconButtons (GitHub, Gmail)
│   │   └── AuthFooterCTA/      — "Ainda não tem conta? Crie seu cadastro!" — texto/href via prop (cadastro vai dizer "Já tem conta? Faça login")
│   └── organisms/
│       ├── LoginForm/          — form completo (FormFields + RememberMeRow + Button + SocialLoginGroup + AuthFooterCTA). SignupForm virá irmão.
│       └── AuthBanner/         — coluna esquerda com imagem (recebe `src` e `alt` via prop) + logo "code connect" sobreposto. Reusado por login/cadastro com banners diferentes.
│   └── templates/
│       └── AuthLayout/         — shell de duas colunas (`banner` slot, `children` slot, fundo escuro centralizado). Reusado por login/cadastro.
└── pages/
    └── LoginPage/              — compõe AuthLayout + AuthBanner(src=banner.png) + LoginForm. SignupPage virá irmão usando outro banner e SignupForm.
```

**Cada pasta de componente** contém: `ComponentName.tsx`, `ComponentName.test.tsx`, `index.ts` (re-export). Estilos via Tailwind utility classes.

## Composição da página

```tsx
// LoginPage.tsx
<AuthLayout banner={<AuthBanner src="/banner.png" alt="Code Connect" />}>
  <LoginForm />
</AuthLayout>
```

`LoginForm` mantém estado local com `useState` para os 3 campos (email, senha, lembrar) e chama `console.log` no `onSubmit` por enquanto — sem backend.

## Cobertura de testes (essencial, não exaustiva)

Conforme CLAUDE.md ("essential usage — primary render path and key interactive or conditional behavior"):

- **Button**: renderiza children; chama `onClick`; respeita `disabled`; renderiza seta quando `withArrow`.
- **Input**: renderiza com `placeholder`; emite `onChange`; respeita `type=password`.
- **Checkbox**: alterna estado; chama `onChange`.
- **FormField**: associa `label` ao `input` por `htmlFor` (acessibilidade).
- **RememberMeRow**: ambos checkbox e link "Esqueci a senha" renderizam.
- **SocialLoginGroup**: renderiza ícones GitHub e Gmail.
- **AuthFooterCTA**: renderiza texto e link com `href` da prop.
- **LoginForm**: submete com email/senha preenchidos (chama prop `onSubmit`).
- **AuthBanner**: renderiza `<img>` com `src` recebido.
- **AuthLayout**: renderiza `banner` e `children` em slots distintos.

## Arquivos a modificar / criar

**Modificar:**
- `apps/web/package.json` — deps + script `test`
- `apps/web/vite.config.ts` — plugin Tailwind + bloco `test`
- `apps/web/tsconfig.app.json` — types Vitest/RTL
- `apps/web/src/index.css` — `@import tailwindcss`, fonte Poppins, `@theme`
- `apps/web/src/App.tsx` — renderiza `<LoginPage />`
- `apps/web/src/main.tsx` — remover import de `App.css`

**Remover:**
- `apps/web/src/App.css` — CSS legado do template

**Criar (todos novos):**
- `apps/web/src/test/setup.ts`
- Componentes em `apps/web/src/components/atoms/`, `molecules/`, `organisms/`, `templates/` (cada um com `.tsx`, `.test.tsx`, `index.ts`)
- `apps/web/src/pages/LoginPage/LoginPage.tsx` (+ `index.ts`)

## Verificação end-to-end

1. **Testes**: `pnpm --filter web test` — todos passam.
2. **Lint**: `pnpm --filter web lint` — sem erros.
3. **Build**: `pnpm --filter web build` — sem erros.
4. **Manual no navegador**: `pnpm web:dev`, abrir `http://localhost:5173`:
   - Layout duas colunas com banner à esquerda e formulário à direita, em card escuro centralizado.
   - Título "Login" em Poppins bold; subtítulo "Boas-vindas! Faça seu login.".
   - Campos `Email ou usuário` e `Senha` (com `type=password` mascarando).
   - `Lembrar-me` toggle funcional; link `Esqueci a senha` visível.
   - Botão verde `Login →` chama submit.
   - Divisor `ou entre com outras contas` + ícones GitHub e Gmail.
   - `Ainda não tem conta? Crie seu cadastro!` no rodapé do card.
   - Comparar visualmente com `apps/web/public/login_page.png`.
