// src/router.jsx
import { createBrowserRouter } from "react-router";
import SignUpPage from "./features/auth/pages/SignUpPage";
import SignInPage from "./features/auth/pages/SignInPage";
import ProfilePage from "./features/profile/pages/ProfilePage";
import GameCatalogPage from "./features/games/pages/GameCatalogPage";
import MainLayout from "./layouts/MainLayout";

export const router = createBrowserRouter([
  // Pagine a tutta pagina, senza header (autenticazione)
  { path: "/signin", element: <SignInPage /> },
  { path: "/signup", element: <SignUpPage /> },

  // Area gestionale: header condiviso tramite MainLayout
  {
    element: <MainLayout />,
    children: [
      { path: "/games", element: <GameCatalogPage /> },
      { path: "/profile", element: <ProfilePage /> },
    ],
  },

  { path: "/", element: <SignUpPage /> },
]);
