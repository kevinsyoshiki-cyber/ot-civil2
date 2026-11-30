/**
 * App.tsx — OT Civil Engineering
 * Design: Clean Authority — sticky navbar, all pages, footer
 */
import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/NotFound";
import { Route, Switch } from "wouter";
import ErrorBoundary from "./components/ErrorBoundary";
import { ThemeProvider } from "./contexts/ThemeContext";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import Services from "./pages/Services";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Projects from "./pages/Projects";
import FAQ from "./pages/FAQ";
import ScrollToHash from "@/components/scrolltohash";
import MobileCallBar from "./components/MobileCallBar";
function Layout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1">{children}</main>
      <Footer />
      <div className="md:hidden h-20" aria-hidden="true" />
      <MobileCallBar />
    </div>
  );
}

function Router() {
  return (
    <>
      <ScrollToHash />
      <Switch>
        <Route path="/" component={() => <Layout><Home /></Layout>} />
        <Route path="/services" component={() => <Layout><Services /></Layout>} />
        <Route path="/projects" component={() => <Layout><Projects /></Layout>} />
        <Route path="/faq" component={() => <Layout><FAQ /></Layout>} />
        <Route path="/about" component={() => <Layout><About /></Layout>} />
        <Route path="/contact" component={() => <Layout><Contact /></Layout>} />
        <Route path="/404" component={NotFound} />
        <Route component={NotFound} />
      </Switch>
    </>
  );
}

function App() {
  return (
    <ErrorBoundary>
      <ThemeProvider defaultTheme="light">
        <TooltipProvider>
          <Toaster />
          <Router />
        </TooltipProvider>
      </ThemeProvider>
    </ErrorBoundary>
  );
}

export default App;
