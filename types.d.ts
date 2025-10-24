type EventPayloadMapping = {
  send: string,
  request: string,
  post: string
}

type UnsubscribeFunction = () => void

interface Window {
  
  electron: {

    subscribeSend: (callback: (arg: string) => void) => UnsubscribeFunction,
    
    getRequest: () => Promise<string>,
    
    post: (payload: string) => void
  
  }

}
