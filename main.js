const { app, BrowserWindow, Menu, screen } = require("electron");
const path = require("path");

const localAppData = process.env.LOCALAPPDATA || app.getPath("appData");
app.setPath("userData", path.join(localAppData, "Shoot Recorder Pro", "Data"));

const DESIGN_WIDTH = 1600;
// The complete recorder is 957 CSS pixels tall at the reference width.
// Reserve a small gutter so rounding never creates a window scrollbar.
const DESIGN_CONTENT_HEIGHT = 957;
const VERTICAL_GUTTER = 12;
const MIN_SCALE = 0.67;
const MAX_SCALE = 1.5;

function applyDisplayScale(window) {
  if (window.isDestroyed() || window.webContents.isDestroyed()) return;
  const { width, height } = window.getContentBounds();
  const fittedScale = Math.min(
    width / DESIGN_WIDTH,
    Math.max(0, height - VERTICAL_GUTTER) / DESIGN_CONTENT_HEIGHT
  );
  const scale = Math.min(MAX_SCALE, Math.max(MIN_SCALE, fittedScale));
  window.webContents.setZoomFactor(Number(scale.toFixed(3)));
}

function createWindow() {
  const window = new BrowserWindow({
    width: 1600,
    height: 900,
    useContentSize: true,
    minWidth: 1200,
    minHeight: 675,
    show: false,
    title: "Shoot Recorder Pro",
    icon: path.join(__dirname, "icon-512.png"),
    backgroundColor: "#0d0f10",
    autoHideMenuBar: true,
    webPreferences: {
      contextIsolation: true,
      nodeIntegration: false,
      sandbox: true
    }
  });

  window.loadFile("index.html");
  let scaleTimer;
  const scheduleScale = () => {
    clearTimeout(scaleTimer);
    scaleTimer = setTimeout(() => applyDisplayScale(window), 60);
  };
  const handleDisplayChange = () => scheduleScale();

  window.webContents.once("did-finish-load", () => applyDisplayScale(window));
  window.on("resize", scheduleScale);
  window.on("move", scheduleScale);
  screen.on("display-metrics-changed", handleDisplayChange);
  window.once("closed", () => {
    clearTimeout(scaleTimer);
    screen.removeListener("display-metrics-changed", handleDisplayChange);
  });

  window.once("ready-to-show", () => {
    applyDisplayScale(window);
    window.show();
    window.focus();
  });
}

app.whenReady().then(() => {
  Menu.setApplicationMenu(null);
  createWindow();

  app.on("activate", () => {
    if (BrowserWindow.getAllWindows().length === 0) createWindow();
  });
});

app.on("window-all-closed", () => {
  if (process.platform !== "darwin") app.quit();
});
