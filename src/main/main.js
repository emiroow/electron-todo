const { app, BrowserWindow, ipcMain, dialog } = require("electron");
const path = require("path");
const { startServer, stopServer } = require("./server");

let mainWindow;
let serverPort = 3456;

const isDev = !app.isPackaged;

function createWindow() {
  mainWindow = new BrowserWindow({
    width: 1200,
    height: 800,
    minWidth: 900,
    minHeight: 600,
    frame: false,
    titleBarStyle: "hidden",
    backgroundColor: "#0f172a",
    webPreferences: {
      preload: path.join(__dirname, "preload.js"),
      contextIsolation: true,
      nodeIntegration: false,
    },
    icon: path.join(__dirname, "../../assets/icon.png"),
    show: false,
  });

  const distPath = path.join(__dirname, "../renderer/dist/index.html");
  const devURL = "http://localhost:5173";

  if (isDev) {
    // Try dev server first, fall back to built files
    mainWindow.loadURL(devURL).catch(() => {
      console.log("Dev server not available, loading from dist...");
      mainWindow.loadFile(distPath);
    });
    mainWindow.webContents.openDevTools();
  } else {
    mainWindow.loadFile(distPath);
  }

  mainWindow.once("ready-to-show", () => {
    mainWindow.show();
  });

  mainWindow.on("closed", () => {
    mainWindow = null;
  });
}

// Window control IPC handlers
ipcMain.on("window-minimize", () => {
  if (mainWindow) mainWindow.minimize();
});

ipcMain.on("window-maximize", () => {
  if (mainWindow) {
    if (mainWindow.isMaximized()) {
      mainWindow.unmaximize();
    } else {
      mainWindow.maximize();
    }
  }
});

ipcMain.on("window-close", () => {
  if (mainWindow) mainWindow.close();
});

ipcMain.handle("get-server-port", () => {
  return serverPort;
});

app.whenReady().then(async () => {
  try {
    serverPort = await startServer(serverPort);
    console.log(`Server started on port ${serverPort}`);
  } catch (err) {
    console.error("Failed to start server:", err);
    dialog.showErrorBox("Server Error", "Could not start the backend server.");
    app.quit();
    return;
  }

  createWindow();

  app.on("activate", () => {
    if (BrowserWindow.getAllWindows().length === 0) {
      createWindow();
    }
  });
});

app.on("window-all-closed", () => {
  stopServer();
  if (process.platform !== "darwin") {
    app.quit();
  }
});

app.on("before-quit", () => {
  stopServer();
});
