import './App.css'

function App() {
  return (
    <main className="landing">
      <div className="landing__content">
        <p className="landing__eyebrow">CGS Furniture</p>
        <h1>Coming soon..</h1>
        <p className="landing__subtext">
          Crafted comfort is on the way. Our new collection lands shortly.
        </p>
      </div>

      <div className="chair-scene" aria-hidden="true">
        <div className="chair">
          <div className="chair__back" />
          <div className="chair__seat" />
          <div className="chair__leg chair__leg--left" />
          <div className="chair__leg chair__leg--right" />
          <div className="chair__support chair__support--left" />
          <div className="chair__support chair__support--right" />
        </div>
        <div className="chair-shadow" />
      </div>
    </main>
  )
}

export default App
