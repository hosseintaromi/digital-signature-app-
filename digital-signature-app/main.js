const { app, BrowserWindow, dialog, ipcMain } = require("electron");
const path = require("path");

let mainWindow;

function createWindow() {
  const iconPath =
    process.platform === "darwin"
      ? path.join(__dirname, "assets", "icon.icns")
      : path.join(__dirname, "assets", "icon.png");

  mainWindow = new BrowserWindow({
    width: 900,
    height: 850,
    webPreferences: {
      nodeIntegration: true,
      contextIsolation: false,
    },
    title: "اطلاعات توکن",
    resizable: true,
    icon: iconPath,
    show: false,
  });

  mainWindow.loadFile("index.html");

  mainWindow.once("ready-to-show", () => {
    mainWindow.show();
  });
}

app.whenReady().then(createWindow);

app.on("window-all-closed", () => {
  if (process.platform !== "darwin") {
    app.quit();
  }
});

app.on("activate", () => {
  if (BrowserWindow.getAllWindows().length === 0) {
    createWindow();
  }
});

ipcMain.handle("open-file-dialog", async () => {
  const result = await dialog.showOpenDialog(mainWindow, {
    title: "باز کردن فایل",
    properties: ["openFile"],
    filters: [
      { name: "اسناد", extensions: ["pdf", "doc", "docx"] },
      { name: "همه فایل‌ها", extensions: ["*"] },
    ],
  });

  return result;
});

ipcMain.handle("save-file-dialog", async () => {
  const result = await dialog.showSaveDialog(mainWindow, {
    title: "ذخیره فایل",
    filters: [
      { name: "PDF", extensions: ["pdf"] },
      { name: "همه فایل‌ها", extensions: ["*"] },
    ],
  });

  return result;
});
