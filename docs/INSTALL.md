# Step-by-Step Installation Guide (EN & VI)

First, get the extension files:
1. Download `hide-web-tooltips-v1.0.0.zip` from [**GitHub Releases**](https://github.com/kenhehe58-maker/hide-web-tooltips/releases).
2. Extract it to a **permanent folder** (for example `C:\Tools\hide-web-tooltips` on Windows, or `~/Tools/hide-web-tooltips` on macOS).
   > **Important:** Do **not** delete or rename this folder after installing, or the browser will lose the extension.
3. Inside that folder, you will load the **`extension`** subfolder (the folder that contains `manifest.json`).

![Step 1: Download and extract the release ZIP](images/01-extract-zip.png)

---

## Visual Walkthrough (Chromium Browsers)

### Step 2: Open Extensions Page & Turn On Developer Mode
![Step 2: Open edge://extensions and enable Developer mode](images/02-enable-dev-mode.png)

### Step 3: Click Load Unpacked
![Step 3: Click Load unpacked](images/03-load-unpacked.png)

### Step 4: Select the `extension` Folder
![Step 4: Select the extension folder and confirm](images/04-select-folder.png)

### Step 5: Verify Enabled & Reload Tabs
![Step 5: Verify enabled and reload open tabs](images/05-verify-enabled.png)

---

## 1. Microsoft Edge (Windows & macOS)

1. Open Edge and type **`edge://extensions`** in the address bar, then press **Enter**.
2. Toggle **Developer mode** ON (bottom-left sidebar).
   *(VI: Bật **Chế độ nhà phát triển** ở góc dưới bên trái.)*
3. Click **Load unpacked** (top of the extensions list).
   *(VI: Bấm **Tải tiện ích đã giải nén**.)*
4. Browse to your extracted folder and select the **`extension`** folder (NOT the parent folder).
5. Click **Select Folder**.
6. Verify **Hide Web Tooltips 1.0.0** appears and its toggle is **ON**.
7. Reload your open Facebook / Messenger / YouTube tab (`Ctrl + R` on Windows, `Cmd + R` on macOS).

### Using Facebook / Messenger as a Desktop App (Edge PWA)
If you installed Facebook as a desktop app via Edge:
- The extension is **automatically shared** with Edge's PWA window on the same profile.
- Just switch to the Facebook app window and press **`Ctrl + R`** (or click the reload icon in the title bar).

---

## 2. Google Chrome (Windows, macOS & Linux)

1. Open Chrome and type **`chrome://extensions`** in the address bar, then press **Enter**.
2. Toggle **Developer mode** ON (top-right corner).
3. Click **Load unpacked** (top-left button that appears).
4. Select the **`extension`** folder (the one containing `manifest.json`).
5. Confirm **Hide Web Tooltips 1.0.0** is listed and enabled.
6. Reload your Facebook / Messenger / YouTube tabs (`Ctrl + R` / `Cmd + R`).

*(Tip: Click the puzzle-piece icon next to the address bar → click the Pin icon beside **Hide Web Tooltips** for quick access to the toggles.)*

---

## 3. Brave Browser

1. Open Brave and navigate to **`brave://extensions`**.
2. Turn **Developer mode** ON (top-right corner).
3. Click **Load unpacked**.
4. Select the **`extension`** folder.
5. Reload your open tabs (`Ctrl + R` / `Cmd + R`).

---

## 4. Cốc Cốc (Vietnam)

1. Mở Cốc Cốc, gõ **`coccoc://extensions`** vào thanh địa chỉ rồi nhấn **Enter**.
2. Bật **Chế độ dành cho nhà phát triển** (Developer mode) ở góc trên bên phải.
3. Bấm **Tải tiện ích đã giải nén** (Load unpacked).
4. Chọn thư mục **`extension`** (bên trong thư mục bạn vừa giải nén, nơi có file `manifest.json`).
5. Quay lại tab Facebook / Messenger và bấm **`Ctrl + R`** để tải lại.

---

## 5. Arc Browser

1. Open Arc and navigate to **`arc://extensions`** (or open Settings → Extensions).
2. Enable **Developer mode** (top-right corner).
3. Click **Load unpacked** and select the **`extension`** folder.
4. Reload your open tabs (`Cmd + R` on macOS, `Ctrl + R` on Windows).

---

## 6. Opera & Opera GX

1. Open Opera and navigate to **`opera://extensions`**.
2. Enable **Developer mode** (top-right corner).
3. Click **Load unpacked** and select the **`extension`** folder.
4. Reload your open tabs (`Ctrl + R` / `Cmd + R`).

---

## 7. Vivaldi

1. Open Vivaldi and navigate to **`vivaldi://extensions`**.
2. Enable **Developer mode** (top-right corner).
3. Click **Load unpacked** and select the **`extension`** folder.
4. Reload your open tabs (`Ctrl + R` / `Cmd + R`).

---

## Updating to a New Version

1. Download the new ZIP from [**Releases**](https://github.com/kenhehe58-maker/hide-web-tooltips/releases).
2. Overwrite the files inside your existing `extension` folder (keep the same folder path).
3. Go to `edge://extensions` / `chrome://extensions` and click the **Reload** icon on the **Hide Web Tooltips** card.
4. Reload your open website tabs. Your saved custom domains and toggles are preserved in `chrome.storage.sync`.
