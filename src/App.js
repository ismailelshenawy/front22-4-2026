import AppNavbar from './components/Navbar';
import Footer from './components/Footer';
import AppRoutes from './routes/AppRoutes';


function App() {
  return (
    <>
      <AppNavbar />
      <div className="container mt-4">
        <AppRoutes />
      </div>
      <Footer />
    </>
  );
}

export default App;
