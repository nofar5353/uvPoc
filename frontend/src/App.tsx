// styled-components lets us define React components whose styles are
// co-located with the component definition. Each call to `styled.X`
// returns a new React component with a unique generated class name —
// styles cannot leak to other components.
import styled from 'styled-components';

// `AppContainer` is the outermost layout box. We use `100vw` × `100vh`
// (viewport units) so it always fills the visible window, regardless of
// the user's screen size. We also reset margin/padding because the
// browser's default `<body>` has an 8px margin we don't want.
//
// Tagged template literal syntax: `styled.div` followed by backticks is
// a function call where the backticks pass the CSS string. The browser
// DevTools will show a generated class name like `sc-aXbYz`.
const AppContainer = styled.div`
  width: 100vw;
  height: 100vh;
  margin: 0;
  padding: 0;
  overflow: hidden; /* prevent scrollbars when child contents overflow */
`;

// Until Task 4 introduces the map, the shell shows a placeholder so
// we can visually confirm the full-screen layout actually fills the
// viewport.
const Placeholder = styled.div`
  width: 100%;
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  background: #1a1a1a;
  color: #eaeaea;
  font-family: system-ui, sans-serif;
  font-size: 1.25rem;
`;

function App() {
  return (
    <AppContainer>
      <Placeholder>App shell ready — map arrives in Task 4</Placeholder>
    </AppContainer>
  );
}

export default App;
