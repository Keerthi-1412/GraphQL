# GraphQL Profile

A small React app that logs you in to the Zone01 Normandie platform and builds a personal profile page out of your school data. Everything comes from the platform's GraphQL API, and the graphs are drawn by hand in SVG rather than with a charting library.

## What it does

You sign in with your username or email and password. The app gets a JWT back, keeps it in localStorage and sends it along with every GraphQL request. Once you are in, the profile page shows:

Your basic details, your total XP for the cursus and for each piscine, an XP over time graph, your most recent XP gains, the audits you have done, your audit ratio (done against received) and a yearly activity heatmap. There is also a light and dark theme switch that remembers your choice.

## Built with

React 19, Vite, Apollo Client, React Router, Framer Motion, React Tooltip and React Icons. Styling is plain CSS modules.

## Running it

You need Node 18 or newer.

```bash
npm install
npm run dev
```

Then open the address Vite prints. To make a production build or preview it locally:

```bash
npm run build
npm run preview
```

The API addresses are written directly in `src/contexts/ApolloClient.jsx` and `src/pages/LoginForm.jsx`, so there is no .env file to set up. If you point this at another Hasura based platform, change them there.

## How the code is laid out

src/contexts holds the auth, theme and Apollo client setup, plus the route guard that sends logged out users to the login page.

src/pages has the login page and the profile page.

src/data has the GraphQL query and the hook that sorts the raw response into cursus XP, piscine XP and the activity map.

src/elements has the layout pieces and the cards used on the profile page, including the SVG graphs.

src/styles has the CSS modules and the colour, font and size variables used for theming.

doc has some rough notes I wrote while working out the queries and the auth flow.

## Deploying

The app is set up for GitHub Pages. Vite's base path and the router's basename are both set to `/graphQL`, so if your repository has a different name, change them in `vite.config.js` and `src/App.jsx` first. After that:

```bash
npm run deploy
```

This builds the project and pushes the dist folder to the gh-pages branch.

## Things to know

The tests folder is gone for now because the test files were empty, and there is no test runner in the project yet.

If you get logged out straight away, the token has probably expired. Sign in again and it should work.

If a card says there is no data, check the network tab and look at the GraphQL response for errors.
