## 🚀 First Start BetterClockApp

1. **Open your terminal** and navigate to your project directory:

   cd your-project-folder

2. **Install dependencies**:

   npm install

3. **Start the development server**:

   npm run dev

4. **Open your browser** and visit:

   http://localhost:3000

---

## 📜 Available Commands

| Command         | Description                  |
| --------------- | ---------------------------- |
| `npm run dev`   | Start the development server |
| `npm run build` | Create a production build    |
| `npm run start` | Run the production server    |
| `npm run lint`  | Check code with ESLint       |
| `npm run test`  | Run tests (if configured)    |

---

## ⚙️ Environment Variables

In the root of your project, create a `.env` file with the following content:

NEXT_PUBLIC_API_URL=your_api_endpoint

> **Note:** Variables prefixed with `NEXT_PUBLIC_` are exposed to the browser. Never put secrets under that prefix.

---

## 📦 Material UI - Next.js Example

You can also explore the official Material UI + Next.js example from MUI:

curl https://codeload.github.com/mui/material-ui/tar.gz/master | tar -xz --strip=2 material-ui-master/examples/material-ui-nextjs-ts
cd material-ui-nextjs-ts
yarn install
yarn dev

Then open [http://localhost:3000](http://localhost:3000) in your browser.

---

## 🔗 Online Examples

[![Edit on StackBlitz](https://developer.stackblitz.com/img/open_in_stackblitz.svg)](https://stackblitz.com/github/mui/material-ui/tree/master/examples/material-ui-nextjs-ts)  
[![Edit on CodeSandbox](https://codesandbox.io/static/img/play-codesandbox.svg)](https://codesandbox.io/p/sandbox/github/mui/material-ui/tree/master/examples/material-ui-nextjs-ts)

---

## 📚 Learn More

- [Next.js Documentation](https://nextjs.org/docs) – Learn about Next.js features and API.
- [Customizing Material UI](https://mui.com/material-ui/customization/how-to-customize/) – Learn how to customize Material UI components.

---

## ✅ What's Next?

You now have a working Next.js + Material UI project.  
You can explore the [Material UI templates](https://mui.com/material-ui/getting-started/templates/) for ready-made layouts and components.
