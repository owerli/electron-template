import { app, BrowserWindow, Menu } from "electron"
import isDev from "../utils/isDev.js"



export default function createMenu(mainWindow: BrowserWindow): void {

  const contextMenu: Electron.Menu = Menu.buildFromTemplate([
    {
      label: "Quit",
      click: () => app.quit()
    },
    {
      label: "DevTools",
      click: () => {

        if (!mainWindow.webContents.isDevToolsOpened()) mainWindow.webContents.openDevTools()
        else mainWindow.webContents.closeDevTools()

      },
      visible: isDev()
    }
  ])

  Menu.setApplicationMenu(contextMenu)

}