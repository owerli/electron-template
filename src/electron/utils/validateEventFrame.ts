import { WebFrameMain } from "electron";
import { pathToFileURL } from "url";
import getUIPath from "./getUIPath.js";
import isDev from "./isDev.js";



export default function validateEventFrame(frame: WebFrameMain | null): void {

  if (
    !frame
  ) throw new Error("Event sender frame is null!")

  if (
    isDev()
    && new URL(frame.url).host === "localhost:7777"
  ) return

  if (
    frame.url !== pathToFileURL(getUIPath()).toString()
  ) throw new Error("Malicious event!") 

}