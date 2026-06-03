// The top-level React component. In later tasks we'll grow this into the
// app shell that renders the map; for now it's a placeholder so we can
// verify the React+TS+Vite toolchain works end-to-end.
function App() {
  return <h1>uvPoc — hello world</h1>;
}

// Named-vs-default exports: Vite's template uses `export default`. We keep
// it here for consistency with how `main.tsx` imports it. Later we will
// switch to named exports for our own components (easier refactors, no
// rename mismatches), but App is the entry component so `default` is fine.
export default App;
