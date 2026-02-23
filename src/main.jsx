import ReactDom from "react-dom/client";
import React from "react";
import App from "./App";
import "./global.css";
import AuthProvider from "./context/AuthContext";
import UserProvider from "./context/UserContext";
import AlbumProvider from "./context/AlbumContext";
import SongProvider from "./context/SongContext"
import ArtistProvider from "./context/ArtistContext";
ReactDom.createRoot(document.getElementById("root")).render(
  <AuthProvider>
    <UserProvider>
      <AlbumProvider>
        <SongProvider>
          <ArtistProvider>
      <App />
      </ArtistProvider>
      </SongProvider>
      </AlbumProvider>
    </UserProvider>
  </AuthProvider>
);
