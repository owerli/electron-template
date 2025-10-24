import electron from "electron"



electron.contextBridge.exposeInMainWorld("electron", {

  subscribeSend: (callback) => ipcOn("send", (data) => { callback(data) }),

  getRequest: () => ipcInvoke("request"),

  post: (payload) => ipcSend("post", payload)


} satisfies Window["electron"])


function ipcInvoke<K extends keyof EventPayloadMapping>(
  key: K
): Promise<EventPayloadMapping[K]> {

  return electron.ipcRenderer.invoke(key)

}

function ipcOn<K extends keyof EventPayloadMapping>(
  key: K,
  callback: (payload: EventPayloadMapping[K]) => void
): UnsubscribeFunction {

  const callbackWrapper = (_: Electron.IpcRendererEvent, data: any) => {

      callback(data)

  }

  electron.ipcRenderer.on(key, callbackWrapper)

  return () => electron.ipcRenderer.off(key, callbackWrapper)

}

function ipcSend<K extends keyof EventPayloadMapping>(
  key: K,
  payload: EventPayloadMapping[K]
): void {

  electron.ipcRenderer.send(key, payload)

}
