import { Outlet } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { ErrorBoundary } from "react-error-boundary";
import { ToastContainer } from "react-toastify";
import ErrorFallBackPage from "../pages/ErrorFallBackPage.jsx";

const MainLayout = () => {
  return (
    <>
      <ErrorBoundary FallbackComponent={ErrorFallBackPage}>
        <Navbar />
        <div className="p-5">
          <Outlet />
          <ToastContainer/>
          <Footer />
        </div>
      </ErrorBoundary>
    </>
  );
};

export default MainLayout;
