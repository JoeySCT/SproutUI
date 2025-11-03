"use client";

import { useEffect } from 'react';
import { useAtom } from 'jotai';
import { 
  lastActualizationAtom,
  themeAtom,
  connectedAtom,
  luxInDomeAtom,
  luxOutDomeAtom,
  uvInDomeAtom,
  uvOutDomeAtom,
  alertAtom,
  imageAtom
} from '~/state/atoms';
import { 
  webSocketService, 
  setLastActualizationSetter,
  setThemeSetter,
  setConnectedSetter,
  setLuxInDomeSetter,
  setLuxOutDomeSetter,
  setUvInDomeSetter,
  setUvOutDomeSetter,
  setAlertSetter,
  setImageSetter
} from '~/services/websocket';

export const WebSocketProvider = () => {
  const [, setLastActualization] = useAtom(lastActualizationAtom);
  const [, setTheme] = useAtom(themeAtom);
  const [, setConnected] = useAtom(connectedAtom);
  const [, setLuxInDome] = useAtom(luxInDomeAtom);
  const [, setLuxOutDome] = useAtom(luxOutDomeAtom);
  const [, setUvInDome] = useAtom(uvInDomeAtom);
  const [, setUvOutDome] = useAtom(uvOutDomeAtom);
  const [, setAlert] = useAtom(alertAtom);
  const [, setImage] = useAtom(imageAtom);

  useEffect(() => {
    // Set all the setter functions for the WebSocket service
    setLastActualizationSetter(setLastActualization);
    setThemeSetter(setTheme);
    setConnectedSetter(setConnected);
    setLuxInDomeSetter(setLuxInDome);
    setLuxOutDomeSetter(setLuxOutDome);
    setUvInDomeSetter(setUvInDome);
    setUvOutDomeSetter(setUvOutDome);
    setAlertSetter(setAlert);
    setImageSetter(setImage);
  }, [
    setLastActualization,
    setTheme,
    setConnected,
    setLuxInDome,
    setLuxOutDome,
    setUvInDome,
    setUvOutDome,
    setAlert,
    setImage
  ]);

  useEffect(() => {
    // You can set this as an environment variable or hardcode for now
    const wsUrl = `ws://192.168.0.204:8765/ws`;
    
    console.log('Initializing WebSocket connection to:', wsUrl);
    webSocketService.connect(wsUrl);
    
    return () => {
      webSocketService.disconnect();
    };
  }, []);

  return null; // This component doesn't render anything
};
