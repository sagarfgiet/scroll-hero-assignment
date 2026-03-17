import Hero from "./components/Hero"

function App() {
  return (
    <div>
      <Hero />
      <div className="h-[200vh] bg-black flex items-center justify-center text-4xl">
        Scroll Down
      </div>
    </div>
  )
}

export default App