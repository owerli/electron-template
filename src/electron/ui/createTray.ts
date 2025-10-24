import { app, BrowserWindow, Menu, Tray } from "electron";
import path from "path";
import showWindow from "./showWindow.js";
import hideWindow from "./hideWindow.js";
import getAssetsPath from "../utils/getAssetsPath.js";



export default function createTray(mainWindow: BrowserWindow): void {

  const tray = new Tray(path.resolve(
    getAssetsPath(),
    "./icons/stars.ico"
  ))

  const contextMenu: Electron.Menu = Menu.buildFromTemplate([
    {
      label: "Quit",
      click: () => app.quit()
    },
    {
      label: "Show",
      click: () => showWindow(mainWindow)
    }
  ])

  tray.setToolTip("LDV")
  tray.setContextMenu(contextMenu)

  tray.on("click", () => {

    if (!mainWindow.isVisible()) showWindow(mainWindow)
    else hideWindow(mainWindow)

  })
  
}