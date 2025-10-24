import { ipcMain } from "electron";
import validateEventFrame from "../utils/validateEventFrame.js";



export default function ipcMainHandle<K extends keyof EventPayloadMapping>(
  key: K, 
  handler: () => EventPayloadMapping[K]
): void {

  ipcMain.handle(key, (event) => {
  
    validateEventFrame(event.senderFrame)

    return handler()
  
  })
  
}
