import { 
  connectedAtom, 
  lastActualizationAtom, 
  themeAtom,
  luxInDomeAtom,
  luxOutDomeAtom,
  uvInDomeAtom,
  uvOutDomeAtom,
  alertAtom,
  imageAtom
} from '~/state/atoms';

// Global variables to store the setter functions
let setLastActualization: ((value: any) => void) | null = null;
let setTheme: ((value: any) => void) | null = null;
let setConnected: ((value: any) => void) | null = null;
let setLuxInDome: ((value: any) => void) | null = null;
let setLuxOutDome: ((value: any) => void) | null = null;
let setUvInDome: ((value: any) => void) | null = null;
let setUvOutDome: ((value: any) => void) | null = null;
let setAlert: ((value: any) => void) | null = null;
let setImage: ((value: any) => void) | null = null;

// Functions to set the setters (will be called from a React component)
export const setLastActualizationSetter = (setter: (value: any) => void) => {
  setLastActualization = setter;
};

export const setThemeSetter = (setter: (value: any) => void) => {
  setTheme = setter;
};

export const setConnectedSetter = (setter: (value: any) => void) => {
  setConnected = setter;
};

export const setLuxInDomeSetter = (setter: (value: any) => void) => {
  setLuxInDome = setter;
};

export const setLuxOutDomeSetter = (setter: (value: any) => void) => {
  setLuxOutDome = setter;
};

export const setUvInDomeSetter = (setter: (value: any) => void) => {
  setUvInDome = setter;
};

export const setUvOutDomeSetter = (setter: (value: any) => void) => {
  setUvOutDome = setter;
};

export const setAlertSetter = (setter: (value: any) => void) => {
  setAlert = setter;
};

export const setImageSetter = (setter: (value: any) => void) => {
  setImage = setter;
};

class WebSocketService {
  private ws: WebSocket | null = null;
  private reconnectAttempts = 0;
  private maxReconnectAttempts = 5;
  private hasInit = false;

  connect(url: string) {
    this.ws = new WebSocket(url);
    
    this.ws.onopen = () => {
      console.log('WebSocket connected');
      this.reconnectAttempts = 0;
    };
    
    this.ws.onmessage = (event) => {
      this.handleWebSocket(event.data);
    };
    
    this.ws.onclose = () => {
      console.log('WebSocket disconnected');
      this.handleReconnect(url);
    };
    
    this.ws.onerror = (error) => {
      console.error('WebSocket error:', error);
    };
  }

  private handleWebSocket(data: any) {
    const parsedData = JSON.parse(data);
    
    
    if (parsedData.topic.includes("sensors/rotator/image")){
        const encodedData = parsedData.data.encoded_data
        const timestamp = parsedData.data.timestamp


        if (setImage && encodedData) {
            setImage(encodedData);
        }
        if (setLastActualization && timestamp) {
            setLastActualization(timestamp);
        }
    }

    if (parsedData.topic.includes("sensors/rotator/summary")){
       const force_a_timecycle = parsedData.data.sensors.force_a_timecycle
       const light_inside = parsedData.data.sensors.light_inside
       const light_outside = parsedData.data.sensors.light_outside
       const uvb_inside = parsedData.data.sensors.uvb_inside
       const uvb_outside = parsedData.data.sensors.uvb_outside

        // Set the theme to the force_a_timecycle if it is true and the hasInit is false
        if (!this.hasInit && force_a_timecycle === true){
            this.hasInit = true;
        }

        if (this.hasInit){
            if (setTheme) setTheme(force_a_timecycle);
        } else {
            if (setTheme) setTheme(true);
        }

        // Set sensor values
        if (setLuxInDome) setLuxInDome(Number(light_inside))
        if (setLuxOutDome) setLuxOutDome(Number(light_outside))
        if (setUvInDome) setUvInDome(Number(uvb_inside))
        if (setUvOutDome) setUvOutDome(Number(uvb_outside))

    }
    
  }

  private handleReconnect(url: string) {
    if (this.reconnectAttempts < this.maxReconnectAttempts) {
      this.reconnectAttempts++;
      setTimeout(() => {
        this.connect(url);
      }, Math.pow(2, this.reconnectAttempts) * 1000); // Exponential backoff
    }
  }

  disconnect() {
    if (this.ws) {
      this.ws.close();
      this.ws = null;
    }
  }
}

export const webSocketService = new WebSocketService();
