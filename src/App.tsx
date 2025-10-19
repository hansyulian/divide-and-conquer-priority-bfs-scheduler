import "@mantine/core/styles.css";
import { Providers } from "./config/Providers";
import { LandingPage } from "./pages/LandingPage/LandingPage";

function App() {
  return (
    <Providers>
      <LandingPage />
    </Providers>
  );
}

export default App;
