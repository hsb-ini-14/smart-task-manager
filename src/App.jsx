import Navbar from "./components/Navbar";
import MainRoutes from "./routes/MainRoutes";

const App = () => {
  return (
    <div className="min-h-screen bg-activeText/5">
      <Navbar />
      <div className="p-20">
        <MainRoutes />
      </div>
    </div>
  );
};

export default App;
