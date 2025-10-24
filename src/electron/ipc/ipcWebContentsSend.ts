import { WebContents } from "electron";



export default function ipcWebContentsSend<K extends keyof EventPayloadMapping>(
  key: K, 
  webContents: WebContents, 
  payload: EventPayloadMapping[K]
): void {

  webContents.send(key, payload)
  
}