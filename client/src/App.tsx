import { Switch, Route } from "wouter";
import { useState, useEffect } from "react";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import Home from "@/pages/Home";
import Onboarding from "@/pages/Onboarding";
import About from "@/pages/About";
import NotFound from "@/pages/not-found";

const NAME_KEY = "nolas-tracker-name";
const CODE_KEY = "nolas-tracker-code";

function TrackerApp() {
  const [name, setName] = useState<string | null>(null);
  const [familyCode, setFamilyCode] = useState<string | null>(null);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const storedName = localStorage.getItem(NAME_KEY);
    const storedCode = localStorage.getItem(CODE_KEY);
    if (storedName && storedCode) {
      setName(storedName);
      setFamilyCode(storedCode);
    }
    setLoaded(true);
  }, []);

  const handleOnboardingComplete = (displayName: string, code: string) => {
    localStorage.setItem(NAME_KEY, displayName);
    localStorage.setItem(CODE_KEY, code);
    setName(displayName);
    setFamilyCode(code);
  };

  const handleLogout = () => {
    localStorage.removeItem(NAME_KEY);
    localStorage.removeItem(CODE_KEY);
    setName(null);
    setFamilyCode(null);
  };

  if (!loaded) return null;

  if (!name || !familyCode) {
    return <Onboarding onComplete={handleOnboardingComplete} />;
  }

  return (
    <Home
      name={name}
      familyCode={familyCode}
      onLogout={handleLogout}
    />
  );
}

function Router() {
  return (
    <Switch>
      <Route path="/about" component={About} />
      <Route path="/" component={TrackerApp} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Router />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
