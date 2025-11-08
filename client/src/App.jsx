import {
  Route,
  createBrowserRouter,
  createRoutesFromElements,
  RouterProvider,
  Navigate,
} from "react-router-dom";
import MainLayout from "./layouts/MainLayout";
import HomePage from "./pages/HomePage";
import NotFoundPage from "./pages/NotFoundPage";
import ToDoList from "./components/ToDoList";
import { createContext } from "react";
import AddPage from "./pages/AddPage";
import EditPage from "./pages/AddPage";
import ProtectedRoute from "./components/ProtectedRoute";
import LoginPage from "./pages/LoginPage";
import RegisterPage from "./pages/RegisterPage";
const baseUrl = import.meta.env.VITE_API_URL;

export const BaseUrlContext = createContext();



const RegisterAndLogin = () => {
  localStorage.clear();
  return <RegisterPage />;
};

const App = () => {
  const router = createBrowserRouter(
    createRoutesFromElements(
      <>
        <Route path="/" element={<MainLayout />}>
          <Route
            index
            element={
              <ProtectedRoute>
                <HomePage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/view-all"
            element={
              <BaseUrlContext.Provider value={baseUrl}>
                <ToDoList />
              </BaseUrlContext.Provider>
            }
          />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterAndLogin />} />
          <Route
            path="/add-item"
            element={
              <ProtectedRoute>
                <AddPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/edit-item/:id"
            element={
              <ProtectedRoute>
                <EditPage />
              </ProtectedRoute>
            }
          />
        </Route>

        <Route path="*" element={<NotFoundPage />}></Route>
      </>
    )
  );

  return <RouterProvider router={router} />;
};

export default App;
