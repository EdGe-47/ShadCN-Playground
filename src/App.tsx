import ShadCNPlayground from './components/ShadCNPlayground'
import { ThemeProvider } from "@/Context/ThemeProvider"

const App = () => {
  return (
    <ThemeProvider defaultTheme="dark" storageKey="vite-ui-theme">
      <ShadCNPlayground />
    </ThemeProvider>
  )
}

export default App