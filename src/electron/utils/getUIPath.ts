import { app } from "electron";
import path from "path";



export default function getUIPath(): string {

  return path.resolve(
    app.getAppPath(),
    "./dist-react/index.html"
  )

}