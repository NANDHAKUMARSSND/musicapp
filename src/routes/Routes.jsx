import { createBrowserRouter } from "react-router-dom";
import Login from "../auth/Login";
import Layout from "../pages/Layout";
import Home from "../pages/Home";
import ForgetPassword from "../auth/ForgetPassword";

import Register from "../auth/Register";
import PageNotFound from "../pages/PageNotFound";
import UserLayout from "../components/user/UserLayout";
import UserAccount from "../components/user/UserAccount";
import UpadtePicture from "../components/user/UpadtePicture";
import UpdateProfile from "../components/user/UpdateProfile";
import UpdatePassword from "../components/user/UpdatePassword";
import DeleteAccount from "../components/user/DeleteAccount";
import AdminLayout from "../admin/AdminLayout";
import AdminDashboard from "../admin/AdminDashboard";
import AddAlbum from "../admin/AddAlbum";
import AddSongs from "../admin/AddSongs"
import Dashboard from "../components/Home/Dashboard";
import AlbumDetails from "../components/Home/AlbumDetails";
import PublicRoutes from "./PublicRoutes";
import ProtectedRoutes from "./ProtectedRoutes";
import AdminRoutes from "./AdminRoutes";
import SongDetails from "../components/Home/SongDetails";
import ArtistDetails from "../components/Home/ArtistDetails";
import AddArtist from "../admin/AddArtist"

const routes = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
    children: [
      {
        path: "/",
        element: <Home />,
        children: [
          {
            index: true,
            element: <Dashboard />,
          },
          {
            path: "album-details",
            element: <AlbumDetails />,
          },
          {
            path: "song-details",
            element: <SongDetails />,
          },
          {
            path: "artist-details",
            element: <ArtistDetails />,
          }
         
        ],
      },
      {
        path: "auth/Login",
        element: (
          <PublicRoutes>
            <Login />
          </PublicRoutes>
        ),
      },
      {
        path: "auth/Register",
        element: (
          <PublicRoutes>
            <Register />
          </PublicRoutes>
        ),
      },
      {
        path: "auth/forget-password",
        element: (
          <PublicRoutes>
            <ForgetPassword />
          </PublicRoutes>
        ),
      },
      {
        path: "admin",
        element: (
          <ProtectedRoutes>
            <AdminRoutes>
              {" "}
              <AdminLayout />
            </AdminRoutes>
          </ProtectedRoutes>
        ),
        children: [
          {
            index: true,
            element: (
              <ProtectedRoutes>
                <AdminRoutes>
                  <AdminDashboard />
                </AdminRoutes>
              </ProtectedRoutes>
            ),
          },
          {
            path: "add-album",
            element: (
              <ProtectedRoutes>
                <AdminRoutes>
                  <AddAlbum />
                </AdminRoutes>
              </ProtectedRoutes>
            ),
          },{
            path: "add-song",
            element: (
              <ProtectedRoutes>
                <AdminRoutes>
                 <AddSongs/>
                </AdminRoutes>
              </ProtectedRoutes>
            ),
          },,{
            path: "add-artist",
            element: (
              <ProtectedRoutes>
                <AdminRoutes>
                 <AddArtist/>
                </AdminRoutes>
              </ProtectedRoutes>
            ),
          },
        ],
      },
      {
        path: "user-profile",
        element: (
          <ProtectedRoutes>
            <UserLayout />
          </ProtectedRoutes>
        ),
        children: [
          {
            index: true,
            element: (
              <ProtectedRoutes>
                <UserAccount />
              </ProtectedRoutes>
            ),
          },
          {
            path: "update-picture",
            element: (
              <ProtectedRoutes>
                <UpadtePicture />
              </ProtectedRoutes>
            ),
          },
          {
            path: "update-profile",
            element: (
              <ProtectedRoutes>
                <UpdateProfile />
              </ProtectedRoutes>
            ),
          },
          {
            path: "update-password",
            element: (
              <ProtectedRoutes>
                <UpdatePassword />
              </ProtectedRoutes>
            ),
          },
          {
            path: "delete-account",
            element: (
              <ProtectedRoutes>
                <DeleteAccount />
              </ProtectedRoutes>
            ),
          },
        ],
      },
    ],
  },
  {
    path: "*",
    element: <PageNotFound />,
  },
]);

export default routes;
