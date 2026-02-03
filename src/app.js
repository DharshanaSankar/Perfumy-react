import NavBar from "./components/NavBar";
import SearchBar from "./components/SearchBar";
import Perfume from "./components/Perfume";
import About from "./components/About";
import Footer from "./components/Footer";
function App() {
  return (
    <div>
      <NavBar></NavBar>
      <SearchBar></SearchBar>
      <Perfume />
      <About />
      <Footer />
    </div>
  );
}
export default App
