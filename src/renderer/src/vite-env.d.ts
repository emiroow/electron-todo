/// <reference types="vite/client" />

interface ElectronAPI {
  minimize: () => void;
  maximize: () => void;
  close: () => void;
  getServerPort: () => Promise<number>;
}

interface Window {
  electronAPI: ElectronAPI;
}
