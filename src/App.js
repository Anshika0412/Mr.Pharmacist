import Header from "./components/Header";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import About from "./pages/About";
import Education from "./pages/Education";
import Contact from "./pages/Contact";
import Services from "./pages/Services";

function App() {
  return (
    <div className="min-h-screen w-full bg-gradient-to-r from-green-100 via-gray-200 to-green-100
        dark:from-gray-800 dark:via-green-900 dark:to-gray-800
        dark:text-gray-300 transition-colors duration-700 ease-in-out">
    {/* Golden glow overlay - only visible in dark mode */}
    <div
      className="pointer-events-none absolute inset-0 hidden dark:block
        bg-[repeating-linear-gradient(45deg,rgba(250,204,21,0.2),rgba(250,204,21,0.15)_2px,transparent_2px,transparent_8px)]
        mix-blend-overlay"
    />
      
    <Header/>
    <main>
      <section id="#home"> <Home/> </section>
      {/* <section id="#about"> <About/> </section> */}
      <section id="#education"> <Education/> </section>
       <section id="#services"> <Services/> </section>
      <section id="#contact"> <Contact/> </section>
     
    </main>
    <Footer/>
   </div>
  );
}

export default App;
