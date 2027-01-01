const { app, BrowserWindow, shell } = require('electron');

function createWindow() {
  const win = new BrowserWindow({
    width: 1000,
    height: 700,
    icon: 'icon-512.png',
    autoHideMenuBar: true,
    webPreferences: {
      nodeIntegration: false,
      contextIsolation: true
    }
  });

  // فتح أي روابط خارجية في متصفح المستخدم الافتراضي بأمان
  win.webContents.setWindowOpenHandler(({ url }) => {
    shell.openExternal(url);
    return { action: 'deny' };
  });

  // تحميل النسخة الحية لتطبيق شهادتي لاستقبال إشعارات التحديث تلقائياً
  win.loadURL('https://messaoudi-dz.github.io').catch(() => {

    // في حال عدم وجود إنترنت، يتم فتح النسخة المخزنة داخل التطبيق
    win.loadFile('index.html');
  });
}

app.whenReady().then(createWindow);

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') app.quit();
});
