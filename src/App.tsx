import "@mantine/core/styles.css";
import { Providers } from "./config/Providers";
import { DivideAndConquerPriorityBFSPage } from "./pages/DivideAndConquerPriorityBFSPage/DivideAndConquerPriorityBFSPage";

function App() {
  return (
    <Providers>
      <DivideAndConquerPriorityBFSPage />
    </Providers>
  );
}

export default App;
