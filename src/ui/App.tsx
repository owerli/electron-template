import { useEffect, useState } from 'react'
import reactLogo from './assets/react.svg'
import './App.css'



function App() {

  const [ count, setCount ] = useState(0)
  const [ messageFromMain, setMessageFromMain ] = useState<string>("")
  const [ requestedFromMain, setRequestedFromMain ] = useState<string>("")
  const [ input, setInput ] = useState<string>("")

  useEffect(() => {

    const unsubscribeFunction = window.electron.subscribeSend((payload) => {

      console.log(`Get message from the main at ${ Date.now() }!`)
      setMessageFromMain(payload)

    })

    return unsubscribeFunction

  }, [])

  const requestFromMain = async () => {

    console.log(`Requested data from the main at ${ Date.now() }!`)
    setRequestedFromMain(
      await window.electron.getRequest()
    )

  }

  const postMessageToMain = async () => {

    window.electron.post(input)

  }
 
  return (
    <>
      <div>
        <a href="https://react.dev" target="_blank">
          <img src={reactLogo} className="logo react" alt="React logo" />
        </a>
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
        <h2>
          { messageFromMain }
        </h2>
        <button onClick={requestFromMain}>
          Click to request data
        </button>
        <div>
          { requestedFromMain ? requestedFromMain : "You have not requested any data yet!" } 
        </div>
        <input style={{ height: "32px" }} value={ input } onChange={ (e) => setInput(e.target.value) } />
        <button onClick={postMessageToMain}>
          Post input value
        </button>
      </div>
      <h1>Vite + React + Me</h1>
      <div className="card">
        <button onClick={() => setCount((count) => count + 1)}>
          count is {count}
        </button>
        <p>
          Edit <code>src/App.tsx</code> and save to test HMR
        </p>
      </div>
      <p className="read-the-docs">
        Click on the Vite and React logos to learn more
      </p>
    </>
  )
  
}

export default App
