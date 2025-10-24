import { app } from "electron";
import path from "path";
import isDev from "./isDev.js";



export default function getAssetsPath(): string {

  return path.resolve(
    app.getAppPath(),
    path.join(
      app.getAppPath(),
      isDev() ? "." : "..",
      "/src/assets",
    )
  )

}