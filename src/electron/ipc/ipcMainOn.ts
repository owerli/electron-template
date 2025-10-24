import { ipcMain } from "electron"
import validateEventFrame from "../utils/validateEventFrame.js"



export default function ipcMainOn<K extends keyof EventPayloadMapping>(
  key: K,
  handler: (payload: EventPayloadMapping[K]) => void
): void {

  ipcMain.on(key, (event, payload) => {

    validateEventFrame(event.senderFrame)

    handler(payload)

  })

}