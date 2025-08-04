
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Layout from "./components/Layout";
import Main from "./pages/Main";
import PdClassic from "./pages/PdClassic";
import FancyDinner from "./pages/FancyDinner";
import BBQ from "./pages/BBQ";
import Campus from "./pages/Campus";
import Information from "./pages/Information";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Layout />}>
            <Route index element={<Main />} />
            <Route path="pd-classic" element={<PdClassic />} />
            <Route path="fancy-dinner" element={<FancyDinner />} />
            <Route path="bbq" element={<BBQ />} />
            <Route path="campus" element={<Campus />} />
            <Route path="information" element={<Information />} />
          </Route>
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
