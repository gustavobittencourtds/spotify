import { BrowserRouter, Route, Routes } from "react-router-dom";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { ArtistsList } from "./pages/ArtistsList";
import { Artist } from "./pages/Artist";

const queryClient = new QueryClient();

export function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <BrowserRouter>
        <Routes>
          <Route element={<ArtistsList />} index />
          <Route element={<Artist />} path="/artist/:artistId" />
        </Routes>
      </BrowserRouter>
    </QueryClientProvider>
  )
}
