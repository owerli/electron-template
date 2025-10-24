import { app, BrowserWindow } from "electron"



export default function showWindow(mainWindow: BrowserWindow): void {

  mainWindow.show()

  /* Only for MacOS */
  if (app.dock) {

    app.dock.show()

  }

}