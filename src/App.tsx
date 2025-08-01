import { Authenticated, Unauthenticated, AuthLoading } from "convex/react";
import { SignInForm } from "./SignInForm";
import { SignOutButton } from "./SignOutButton";
import { api } from "../convex/_generated/api";
import { useQuery } from "convex/react";
import { useState, useEffect } from "react";
import { Toaster } from "sonner";

// Components
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Homepage from "./components/Homepage";
import Dashboard from "./components/Dashboard";
import StudentManagement from "./components/StudentManagement";
import BusManagement from "./components/BusManagement";
import RouteOptimization from "./components/RouteOptimization";
import MapView from "./components/MapView";
import SchoolSetup from "./components/SchoolSetup";
import AboutPage from "./components/AboutPage";
import ContactPage from "./components/ContactPage";
import LoginPage from "./components/LoginPage";
import Chatbot from "./components/Chatbot";

function App() {
  const [currentPage, setCurrentPage] = useState('home');
  const user = useQuery(api.auth.loggedInUser);

  const renderPage = () => {
    switch (currentPage) {
      case 'dashboard':
        return <Dashboard onNavigate={setCurrentPage} />;
      case 'students':
        return <StudentManagement />;
      case 'buses':
        return <BusManagement />;
      case 'route-optimization':
        return <RouteOptimization />;
      case 'map':
        return <MapView />;
      case 'school-setup':
        return <SchoolSetup />;
      case 'about':
        return <AboutPage />;
      case 'contact':
        return <ContactPage />;
      case 'login':
        return <LoginPage onBack={() => setCurrentPage('home')} />;
      default:
        return <Homepage onNavigate={setCurrentPage} />;
    }
  };

  // Auto-redirect authenticated users to dashboard
  useEffect(() => {
    if (user && (currentPage === 'home' || currentPage === 'login')) {
      setCurrentPage('dashboard');
    }
  }, [user, currentPage]);

  return (
    <div className="min-h-screen bg-beige-50">
      <AuthLoading>
        <div className="flex items-center justify-center min-h-screen">
          <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-beige-600"></div>
        </div>
      </AuthLoading>
      
      <Authenticated>
        <Navbar currentPage={currentPage} setCurrentPage={setCurrentPage} />
        <main className="container mx-auto px-4 py-8">
          {renderPage()}
        </main>
        <Footer />
        <Chatbot />
      </Authenticated>

      <Unauthenticated>
        <Navbar currentPage={currentPage} setCurrentPage={setCurrentPage} />
        {renderPage()}
        <Footer />
      </Unauthenticated>

      <Toaster position="top-right" richColors />
    </div>
  );
}

export default App;
