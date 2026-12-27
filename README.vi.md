# Hide Web Tooltips

[![Release](https://img.shields.io/github/v/release/kenhehe58-maker/hide-web-tooltips?label=release)](https://github.com/kenhehe58-maker/hide-web-tooltips/releases/latest)
[![Manifest V3](https://img.shields.io/badge/manifest-v3-2563eb)](extension/manifest.json)
[![License: MIT](https://img.shields.io/badge/license-MIT-zinc)](LICENSE)

**[English README](README.md)** | **[AI Index (`llms.txt`)](llms.txt)**

Tiện ích trình duyệt siêu nhẹ (Manifest V3, không cần build) giúp ẩn các ô chú thích nổi khó chịu (hover tooltip) trên **Facebook, Messenger, YouTube, X/Twitter, Discord Web** và bất kỳ trang web nào bạn tự thêm — **không làm hỏng menu, bảng chọn emoji hay các nút bấm**.

![So sánh trước và sau khi ẩn tooltip trên Messenger](docs/images/hero-before-after.png)

---

## Vấn đề mà tiện ích này giải quyết

Khi dùng **Facebook Messenger** bản web hoặc app PWA trên máy tính:
- Mỗi khi bạn đưa chuột vào gần nút **thả cảm xúc (emoji)** trên tin nhắn, một ô mô tả nổi (`role="tooltip"`, ví dụ: *"Bày tỏ cảm xúc bằng biểu tượng cảm xúc"*) cứ **nháy lên ngay vùng thao tác**.
- Khi cần bấm thả cảm xúc nhanh, cái ô đó gây **rối mắt, khó chịu và cản tầm nhìn/thao tác bấm**.
- Facebook **không có tùy chọn tắt** trong Cài đặt, và Windows hay trình duyệt cũng không tắt được tooltip web này.

**Hide Web Tooltips** chèn 1 đoạn CSS tối giản theo đúng tên miền để chỉ ẩn phần tooltip (`[role="tooltip"]` và các thẻ tooltip đặc thù của từng web), **giữ nguyên 100% chức năng tương tác**:
- Thanh chọn cảm xúc & bảng emoji (`role="dialog"`) vẫn mở bình thường.
- Menu thả xuống, menu ba chấm (`role="menu"`, `role="listbox"`) vẫn hoạt động bình thường.
- Nút bấm, đường dẫn và phím tắt không bị ảnh hưởng.

---

## Tính năng chính

- **Chế độ toàn cục (`All websites`) & Bật/Tắt riêng từng trang:** Mặc định bật cho mọi trang web với bộ rule an toàn (ARIA `[role="tooltip"]`, Tippy.js, Material UI, Ant Design, Bootstrap 5, Chakra/Zag, GitHub Primer, Reddit) cùng công tắc riêng cho **Facebook (`facebook.com` gồm cả chat), Messenger (chỉ `messenger.com`), YouTube, X/Twitter, Discord Web, Reddit, GitHub, Notion**.
- **Chặn cả tooltip gốc trình duyệt (`title="..."`) & SVG `<title>`:** Tự dời tạm khi bật và khôi phục lại nguyên vẹn khi tắt.
- **Tự thêm domain tùy ý:** Nhập tên miền bất kỳ (vd: `reddit.com`, `notion.so`) ngay trong popup — không cần sửa code.
- **Công tắc tổng (Master switch):** Tạm tắt hoặc bật lại toàn bộ chỉ với 1 lần bấm.
- **Áp dụng tức thì:** Lưu bằng `chrome.storage.sync` và cập nhật ngay lên các tab đang mở (không cần khởi động lại trình duyệt).
- **Không theo dõi, không cần cài thư viện:** Thuần HTML/CSS/JS, không gửi dữ liệu đi đâu.
- **Tự động theo giao diện Sáng / Tối:** Khớp màu nền hệ thống (`prefers-color-scheme`).

![Giao diện popup Hide Web Tooltips sáng và tối](docs/images/06-popup-preview.png)

---

## Cài nhanh (30 giây)

1. Tải file `.zip` mới nhất tại [**Releases**](https://github.com/kenhehe58-maker/hide-web-tooltips/releases) và giải nén ra một thư mục cố định (ví dụ `C:\Tools\hide-web-tooltips` hoặc `D:\hide-web-tooltips` — **đừng xóa/đổi tên sau khi cài**).
   - Hoặc clone repo:
     ```bash
     git clone https://github.com/kenhehe58-maker/hide-web-tooltips.git
     ```
2. Mở trang quản lý tiện ích của trình duyệt:
   - **Microsoft Edge:** `edge://extensions`
   - **Google Chrome:** `chrome://extensions`
   - **Brave:** `brave://extensions`
   - **Cốc Cốc / Opera / Vivaldi / Arc:** xem hướng dẫn chi tiết từng bước tại [docs/INSTALL.md](docs/INSTALL.md)
3. Bật **Developer mode** (Chế độ nhà phát triển).
4. Bấm **Load unpacked** (Tải tiện ích đã giải nén) và chọn thư mục **`extension`** bên trong thư mục vừa giải nén.
5. Quay lại tab Facebook / Messenger / YouTube rồi bấm tải lại (`Ctrl + R` trên Windows, `Cmd + R` trên macOS).

> **Xem hướng dẫn step-by-step đầy đủ cho từng trình duyệt & app PWA:** [docs/INSTALL.md](docs/INSTALL.md)

---

## Tài liệu & Bộ Prompt AI

| Tài liệu | Nội dung |
| :--- | :--- |
| [README.md](README.md) | Bản tiếng Anh |
| [docs/INSTALL.md](docs/INSTALL.md) | Hướng dẫn từng bước cho Edge, Chrome, Brave, Arc, Opera, Vivaldi, Cốc Cốc & cửa sổ PWA |
| [docs/CUSTOMIZE.md](docs/CUSTOMIZE.md) | Cách dùng DevTools soi selector tooltip & tự thêm rule cho web bất kỳ |
| [docs/FAQ.md](docs/FAQ.md) | Câu hỏi thường gặp (độ an toàn, quyền truy cập, khắc phục lỗi, cách gỡ) |
| [prompts/README.md](prompts/README.md) | Bộ prompt copy-paste để nhờ AI tự cài đặt, tùy biến selector và mở rộng tính năng |
| [skills/hide-web-tooltips/SKILL.md](skills/hide-web-tooltips/SKILL.md) | Skill tái sử dụng (`SKILL.md`) cho Claude Code, Antigravity & Cursor |

---

## Quyền truy cập & Quyền riêng tư

- **`storage`:** Chỉ dùng để lưu trạng thái bật/tắt và danh sách domain bạn tự thêm qua `chrome.storage.sync`.
- **`<all_urls>`:** Giúp kích hoạt ngay lập tức cho bất kỳ domain nào bạn tự thêm trong popup mà không phải cài lại tiện ích. Trong `content.js`, tiện ích kiểm tra danh sách domain **trước tiên** — nếu không khớp thì không làm gì cả.
- **Không gửi request ra ngoài, không thu thập dữ liệu, không quảng cáo.**

---

## Các câu hỏi / lỗi thường gặp mà tiện ích giải quyết

- **Cách tắt dòng chữ *"Bày tỏ cảm xúc bằng biểu tượng cảm xúc"* cứ nháy lên trên Messenger?** — Đã bật sẵn cho `facebook.com` và `messenger.com`.
- **Dùng Facebook/Messenger dạng app trên Edge (PWA) có tắt được không?** — Có, chỉ cần cài trên Edge cùng profile rồi bấm `Ctrl + R` trong cửa sổ app Facebook.
- **Có tắt được tooltip trên YouTube, X/Twitter, Discord Web không?** — Có sẵn công tắc bật/tắt riêng từng trang.
- **Muốn tắt tooltip trên trang web khác mà không cài Stylus hay uBlock Origin?** — Mở popup của tiện ích → thêm tên miền vào mục **Custom domains**.

---

## Giấy phép

[MIT](LICENSE) — tự do sử dụng, chỉnh sửa và chia sẻ.
