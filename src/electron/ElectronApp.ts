import { app, BrowserWindow } from "electron"
import getPreloadPath from "./utils/getPreloadPath.js"
import isDev from "./utils/isDev.js"
import getUIPath from "./utils/getUIPath.js"
import handleCloseEvent from "./ui/handleCloseEvent.js"
import createMenu from "./ui/createMenu.js"
import createTray from "./ui/createTray.js"
import ipcWebContentsSend from "./ipc/ipcWebContentsSend.js"
import ipcMainHandle from "./ipc/ipcMainHandle.js"
import ipcMainOn from "./ipc/ipcMainOn.js"



class ElectronApp {

  protected mainWindow: BrowserWindow | null = null

  protected hasMainWindow(): this is { mainWindow: BrowserWindow } {

    return this.mainWindow instanceof BrowserWindow

  }

  public load(): void {

    app.on("ready", () => {

      this.mainWindow = new BrowserWindow({
          webPreferences: {
          preload: getPreloadPath(),
          devTools: true
        }
      })

      if (isDev()) {
  
        this.mainWindow.loadURL("http://localhost:7777")
  
      } else {
    
        this.mainWindow.loadFile(
          getUIPath()
        )
    
      }

      handleCloseEvent(this.mainWindow)
      
      createMenu(this.mainWindow)
    
      createTray(this.mainWindow)

      this.testIpc()

    })

  }

  private testIpc(): void {

    setInterval(() => {
    
      if (!this.hasMainWindow()) return

      ipcWebContentsSend("send", this.mainWindow.webContents, "It's an Electron Project. Welcome!")
    
    }, 5000)

    ipcMainHandle("request", () => {

      return "You have successfully requested this greeting string from the main!"

    })

    ipcMainOn("post", (payload) => {

      console.log(`The main get string from the render! Your string: "${ payload }"`)

      if (!this.hasMainWindow()) return

      ipcWebContentsSend("send", this.mainWindow.webContents, `It's an Electron Project. Welcome! You are post some string to the main. Your string is "${ payload }"`)

    })

  }

}

const electronApp = new ElectronApp() 
export default electronApp