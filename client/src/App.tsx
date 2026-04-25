import { Switch, Route } from "wouter";
import { useState, useEffect } from "react";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import Landing from "@/pages/Landing";
import Home from "@/pages/Home";
import Onboarding from "@/pages/Onboarding";
import About from "@/pages/About";
import NotFound from "@/pages/not-found";

const NAME_KEY = "nolas-tracker-name";
const CODE_KEY = "nolas-tracker-code";

type Screen = "loading" | "landing" | "onboarding" | "home";

function TrackerApp() {
  const [screen, setScreen] = useState<Screen>("loading");
  const [name, setName] = useState<string | null>(null);
  const [familyCode, setFamilyCode] = useState<string | null>(null);

  useEffect(() => {
    const storedName = localStorage.getItem(NAME_KEY);
    const storedCode = localStorage.getItem(CODE_KEY);
    if (storedName && storedCode) {
      setName(storedName);
      setFamilyCode(storedCode);
      setScreen("home");
    } else {
      setScreen("landing");
    }
  }, []);

  const handleOnboardingComplete = (displayName: string, code: string) => {
    localStorage.setItem(NAME_KEY, displayName);
    localStorage.setItem(CODE_KEY, code);
    setName(displayName);
    setFamilyCode(code);
    setScreen("home");
  };

  const handleLogout = () => {
    localStorage.removeItem(NAME_KEY);
    localStorage.removeItem(CODE_KEY);
    setName(null);
    setFamilyCode(null);
    setScreen("landing");
  };

  if (screen === "loading") return null;

  if (screen === "landing") {
    return <Landing onBegin={() => setScreen("onboarding")} />;
  }

  if (screen === "onboarding") {
    return (
      <div className="anim-fade-in" style={{ animationDuration: "0.45s" }}>
        <Onboarding onComplete={handleOnboardingComplete} />
      </div>
    );
  }

  return (
    <div className="anim-fade-in" style={{ animationDuration: "0.4s" }}>
      <Home
        name={name!}
        familyCode={familyCode!}
        onLogout={handleLogout}
      />
    </div>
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
