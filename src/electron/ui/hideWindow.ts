import { app, BrowserWindow } from "electron"



export default function hideWindow(mainWindow: BrowserWindow): void {

  mainWindow.hide()

  /* Only for MacOS */
  if (app.dock) {

    app.dock.hide()

  }

}