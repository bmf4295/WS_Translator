import { useEffect } from 'react'
import StartCamera from './scripts/Camera'
import './App.css'

function App() {

  useEffect(() => {
    StartCamera();
  }, []);

  return (
    <>
      <div>
        <p>Welcome</p>
        <video id="camera-feed" autoPlay playsInline muted></video>
      </div>
    </>
  )
}

export default App
