import { app, BrowserWindow } from "electron";
import hideWindow from "./hideWindow.js";



export default function handleCloseEvent(mainWindow: BrowserWindow): void {

  let willClose: boolean = false

  mainWindow.on("close", (event) => {

    if (willClose) return

    event.preventDefault()

    hideWindow(mainWindow)

  })

  app.on("before-quit", () => {

    willClose = true

  })

  mainWindow.on("show", () => {

    willClose = false

  })

}