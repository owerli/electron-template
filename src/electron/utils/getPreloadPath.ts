import { app } from "electron"
import path from "path"
import isDev from "./isDev.js"



export default function getPreloadPath(): string {

  return path.resolve(
    app.getAppPath(),
    path.join(
      app.getAppPath(),
      isDev() ? "." : "..",
      "/dist-electron/preload.cjs",
    )
  )

}