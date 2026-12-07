# Take Ownership — Thiết bị tân trang, minh bạch tình trạng

**English:** [SHOWCASE.md](SHOWCASE.md)

> Xây trong 90 phút tại AWS re:Invent 2026 Watch & Build Party — Thành phố Hồ Chí Minh  
> AWS First Cloud Journey · Kiro + AgentWorks · 5 tháng 12, 2026

[![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?style=flat-square&logo=typescript&logoColor=white)](frontend/tsconfig.json)
[![React](https://img.shields.io/badge/React-19-61DAFB?style=flat-square&logo=react&logoColor=black)](frontend/package.json)
[![FastAPI](https://img.shields.io/badge/FastAPI-0.115-009688?style=flat-square&logo=fastapi&logoColor=white)](backend/)
[![Tests](https://img.shields.io/badge/tests-109%2F109-06D6A0?style=flat-square)](#kiểm-thử)

---

![Trang chủ Take Ownership tại 1440px](showcase-assets/home.png)

Take Ownership là web shop cho các thiết bị laptop, điện thoại và máy tính bảng đã được kiểm định và tân trang. Mỗi thiết bị hiển thị rõ **cấp tình trạng** (A / B / C / Parts) và **độ khỏe pin** (0–100%) để khách hàng biết chính xác mình mua gì — không đoán mò, không bất ngờ.

Đây là bài nộp của đội tại AWS re:Invent 2026 Watch & Build Party, xây từ đầu bằng **Kiro** và workflow có cấu trúc **AgentWorks**.

**→ [Hướng dẫn thử thách](README.vi.md) · [Thông tin nộp bài](SUBMISSION.md) · [Nhật ký AgentWorks](agentworks-docs/audit.md)**

---

## Vấn đề

Take Ownership trước đây bán hàng qua tin nhắn. Dữ liệu tình trạng và pin nằm trong bảng tính. Khách không thể xem tồn kho, hiểu mức độ hao mòn hay kiểm chứng pin trước khi mua. Chủ cửa hàng không có giao diện theo dõi đơn hay quản lý kho.

## Giải pháp

Một web shop đầy đủ: **cửa hàng** cho khách tìm kiếm, lọc và mua; **trang quản lý** cho chủ quản lý sản phẩm và đơn hàng.

| Khách hàng | Chủ cửa hàng |
|---|---|
| Tìm kiếm và lọc theo tên, loại, grade | Thêm, sửa, xóa sản phẩm |
| Badge grade và thanh pin trên mỗi sản phẩm | Xem tất cả đơn hàng, mới nhất trước |
| Cảnh báo hết hàng, giới hạn số lượng | Đổi trạng thái đơn (hủy trả lại kho) |
| Giỏ hàng lưu qua refresh | Doanh thu, số đơn, bảng thiết bị sắp hết |
| Thanh toán với kiểm tra SĐT và email | — |
| Xác nhận đơn với mã tra cứu | — |
| Tra cứu đơn theo số điện thoại | — |
| So sánh hai thiết bị | — |

---

## Ảnh minh họa

<table>
<tr>
<td width="50%">

**Trang chủ — 1440px**

![Trang chủ](showcase-assets/home.png)

Hero section, bộ lọc, lưới sản phẩm với badge grade và thanh pin.

</td>
<td width="50%">

**Trang chủ — điện thoại 390px**

![Trang chủ mobile](showcase-assets/home-mobile.png)

Bố cục một cột, đầy đủ thông tin grade và pin ở mọi kích cỡ màn hình.

</td>
</tr>
<tr>
<td>

**Trang sản phẩm**

![Chi tiết sản phẩm](showcase-assets/product-detail.png)

Bố cục hai cột: ảnh và bảng mua hàng sticky. Ý nghĩa grade, thanh pin, số lượng tồn.

</td>
<td>

**Giỏ hàng**

![Giỏ hàng](showcase-assets/cart.png)

Tóm tắt đơn sticky, điều chỉnh số lượng theo tồn kho, hiển thị rõ miễn phí ship.

</td>
</tr>
<tr>
<td>

**So sánh thiết bị**

![So sánh](showcase-assets/compare.png)

Chấm điểm 4 tiêu chí: giá, grade, pin, sẵn có. Cột thắng được đánh dấu. Khuyến nghị bằng tiếng Việt.

</td>
<td>

**Tổng quan quản lý**

![Tổng quan admin](showcase-assets/admin-overview.png)

Doanh thu (đơn chưa hủy), tổng số đơn, bảng thiết bị sắp hết (≤ 3 đơn vị).

</td>
</tr>
<tr>
<td>

**Thanh toán**

![Thanh toán](showcase-assets/checkout.png)

Kiểm tra lỗi theo từng trường. SĐT (10 chữ số, bắt đầu 0) và email được kiểm tra trước khi đặt.

</td>
<td>

**Máy tính bảng — 768px**

![Trang chủ tablet](showcase-assets/home-tablet.png)

Lưới hai cột, điều hướng đầy đủ, bộ lọc responsive.

</td>
</tr>
</table>

---

## Kết quả thi đấu

### Bài nộp chính thức — 90 phút · `main` / [`5d7ebfe`](https://github.com/HuynhHao080/take-ownership/commit/5d7ebfe)

| # | Tiêu chí | Kết quả |
|---|---|---|
| 1 | `npm run dev` khởi động; trang chủ hiển thị 10 thiết bị đúng ảnh, giá, grade, pin | ✅ |
| 2 | Tìm kiếm theo tên (không phân biệt hoa thường), lọc loại, lọc grade | ✅ |
| 3 | Mua end-to-end: thêm giỏ → đổi số lượng → đặt hàng → xem mã; kho giảm; đơn hiện trong admin | ✅ |
| 4 | Ship và tổng đúng quy tắc; chặn hết hàng và vượt kho | ✅ |
| 5 | Thêm/sửa sản phẩm; store cập nhật ngay | ✅ |
| 6 | Dữ liệu sống qua restart; `npm run seed` khôi phục mẫu | ✅ |
| 7 | `npm test` pass, có test ship và kho, không lỗi console | ✅ |
| 8 | Giao diện theo brand trong `docs/BRAND.md` | ✅ |

**8/8 tiêu chí bắt buộc. 53/53 bài kiểm thử trong phiên bản thi đấu.**

> *Kết quả trên là tự đánh giá theo tiêu chí trong `docs/requirements.md`. Điểm chính thức do ban giám khảo xác định.*

### Điểm cộng đã làm

| Tính năng | Điểm | Trạng thái |
|---|---|---|
| Sắp xếp theo giá hoặc pin | +2 | ✅ |
| Giỏ hàng sống qua refresh | +2 | ✅ localStorage |
| Kiểm tra SĐT và email ở checkout | +2 | ✅ Lỗi inline theo từng trường |
| Xóa sản phẩm trong admin, có xác nhận | +2 | ✅ Lịch sử đơn không bị ảnh hưởng |
| Đổi trạng thái đơn trong admin | +2 | ✅ |
| Hủy đơn trả lại kho | +2 | ✅ Idempotent |
| Tra cứu đơn theo số điện thoại | +3 | ✅ |
| Tổng quan admin: doanh thu, đơn, sắp hết | +3 | ✅ |
| Tính năng riêng: so sánh thiết bị | +2 | ✅ 4 tiêu chí, highlight cột thắng |

**9/9 bonus. Tối đa 20 điểm cộng.**

> *Kết quả bonus trên là tự đánh giá. Điểm chính thức do ban giám khảo xác định.*

### Nâng cấp UI sau thi đấu — `enhancement/premium-ui`

Sau khi thi đấu kết thúc, một bản thiết kế UI nâng cao được thực hiện trên nhánh riêng. Thông tin này được ghi lại để minh bạch, không tính vào điểm thi đấu.

**109/109 bài kiểm thử trong phiên bản premium** (Vitest 29 + pytest 38 + Playwright 42).

---

## Kiến trúc hệ thống

### Tổng quan

```mermaid
graph TB
    Browser["Trình duyệt<br/>React 19 · TypeScript · Vite"]

    subgraph Frontend["frontend/"]
        Pages["Trang<br/>Home · Product · Cart<br/>Checkout · Admin · Compare · Lookup"]
        Cart_State["Giỏ hàng<br/>localStorage"]
        API_TS["api.ts<br/>fetch wrapper"]
    end

    subgraph Backend["backend/app/"]
        FastAPI["FastAPI<br/>REST API"]
        Rules["rules.py<br/>ship · kho · kiểm tra"]
        Routes["routes.py<br/>sản phẩm · đơn hàng · admin"]
        DB_layer["db.py<br/>SQLAlchemy Core"]
    end

    SQLite[("SQLite<br/>data/app.db")]
    Images["seed/images/<br/>FastAPI StaticFiles"]

    subgraph Tests["Kiểm thử tự động"]
        Vitest["Vitest 29"]
        Pytest["pytest 38"]
        PW["Playwright 42"]
    end

    Browser -->|"/api"| FastAPI
    Browser -->|"/images"| Images
    Pages --> API_TS
    API_TS --> FastAPI
    Cart_State --> Pages
    FastAPI --> Rules
    FastAPI --> Routes
    Routes --> DB_layer
    DB_layer --> SQLite
    Vitest -.-> Pages
    Pytest -.-> Rules
    PW -.-> Browser
```

### Luồng đặt hàng

```mermaid
sequenceDiagram
    participant C as Khách hàng
    participant API as FastAPI /api/orders
    participant Rules as rules.py
    participant DB as SQLite

    C->>API: POST /api/orders {thông tin, giỏ hàng}
    API->>Rules: validate_customer(tên, SĐT, email, địa chỉ)
    Rules-->>API: lỗi[] hoặc OK
    API->>DB: SELECT sản phẩm theo ID
    loop mỗi dòng
        API->>Rules: can_buy(tồn kho, số lượng)
        Rules-->>API: OK / 422
        Note over API: tạm tính += giá × số lượng
    end
    API->>Rules: shipping_fee(tạm tính)
    Rules-->>API: 0 hoặc 30.000
    API->>DB: INSERT đơn hàng (snapshot)
    API->>DB: INSERT dòng đơn (tên, giá tại thời điểm mua)
    API->>DB: UPDATE tồn kho - số lượng
    API-->>C: {mã đơn, tạm tính, ship, tổng}
```

---

## Điểm nổi bật kỹ thuật

**Giá tính phía backend.** Frontend không tự tính tổng để lưu. `POST /api/quote` và `POST /api/orders` đều đọc giá trực tiếp từ DB, tránh gian lận phía client.

**Quy tắc phí ship.** `rules.py::shipping_fee`: miễn phí từ 500.000 ₫, tính 30.000 ₫ nếu thấp hơn. 5 bài pytest kiểm tra các biên giới, bao gồm 499.999 ₫ và 500.000 ₫.

**Trừ kho trong cùng transaction.** Nếu bất kỳ dòng nào không qua `can_buy`, toàn bộ request bị từ chối 422 trước khi có bất kỳ ghi vào DB.

**Snapshot tên và giá sản phẩm.** `order_lines` lưu `product_name` và `unit_price` tại thời điểm đặt hàng. Sửa hay xóa sản phẩm sau không làm hỏng lịch sử đơn.

**Hủy đơn trả kho idempotent.** Hủy hai lần không cộng kho hai lần. Nếu sản phẩm đã bị xóa, việc trả kho là no-op.

**Xóa sản phẩm an toàn.** Xóa sản phẩm giữ nguyên `order_lines`. Bảng đơn hàng vẫn hiện đúng tên và tổng tiền.

**Chấm điểm so sánh thiết bị.** `frontend/src/lib/compare.ts` chứa `scorePair`, `axisWinners`, `compareAdvice` là pure functions được kiểm thử 18 Vitest unit cases. Bốn tiêu chí: giá (thấp hơn thắng), grade, pin, tồn kho.

**Giỏ hàng bền.** `cart.tsx` ghi vào `localStorage` mỗi khi thay đổi, khôi phục khi mount. Playwright xác nhận tính bền qua `page.reload()`.

**Hệ thống thiết kế responsive.** `styles.css` dùng thang spacing 4-point, `margin-inline: auto` (logical property, không bị override bởi shorthand), `min-height: 100dvh` flex shell. Font tiếng Việt dùng Instrument Sans (hỗ trợ dấu đầy đủ); Instrument Serif chỉ dùng cho logo.

**DB riêng cho từng nhóm E2E.** Hai Playwright project trên hai cổng (5173/8000 và 5174/8001) với hai file DB riêng. `visual-check.spec.ts` cần DB sạch (0 đơn); không bao giờ bị ảnh hưởng bởi các test khác tạo đơn.

**Launcher Node.js đa nền tảng.** `e2e/serve.mjs` dùng `spawn` với `shell: false`, tránh Windows CMD phân tích ký tự `&` trong đường dẫn workspace.

---

## Bắt đầu

**Yêu cầu:** Node.js 22.12+, Python 3.12, [uv](https://docs.astral.sh/uv/), Google Chrome (cho Playwright).

```bash
npm install       # cài đặt cả hai phần; postinstall chạy `uv sync`
npm run dev       # khởi động FastAPI :8000 và Vite :5173
npm run seed      # đặt lại database về 10 thiết bị mẫu
npm test          # Vitest + pytest + Playwright (dùng DB riêng)
```

Mở **http://localhost:5173** sau `npm run dev`.

**Windows — đường dẫn workspace có ký tự `&`:** nếu `npm test` báo `'Build' is not recognized`, đặt script shell một lần:

```powershell
npm config set script-shell "C:\Program Files\PowerShell\7\pwsh.exe"
```

---

## Hướng dẫn demo 90 giây

| Bước | Thao tác | Quan sát |
|---|---|---|
| 1 | Mở http://localhost:5173 | Hero, 10 thẻ sản phẩm, badge grade màu khác nhau, thanh pin |
| 2 | Tìm "macbook" | 1 kết quả, không phân biệt hoa thường |
| 3 | Lọc → Điện thoại | 3 điện thoại |
| 4 | Nhấn MacBook Air M1 | Grade A, pin 92%, giá, số lượng tồn |
| 5 | Thêm 2 vào giỏ | Số trên header chuyển thành 2 |
| 6 | Mở giỏ | 29.800.000 ₫, Miễn phí ship |
| 7 | Thanh toán → gửi rỗng | Lỗi theo từng trường, không tạo đơn |
| 8 | Điền đúng → đặt hàng | Trang xác nhận, mã TO-XXXXXX |
| 9 | Admin → Tổng quan | Doanh thu, số đơn, d01 còn ít hơn |
| 10 | Admin → Đơn hàng → Shipping | Đổi trạng thái |
| 11 | Tra cứu → 0901234567 | Đơn hàng và trạng thái theo SĐT |
| 12 | So sánh → d01 vs d04 | Cột thắng highlight, khuyến nghị tiếng Việt |

---

## Kiểm thử

| Bộ test | Số lượng | Phạm vi |
|---|---|---|
| Vitest | 29 | `formatVnd`, lọc, sắp xếp, tính giỏ, SĐT/email, so sánh (18 cases) |
| pytest | 38 | Quy tắc ship, kho, đặt hàng, đổi trạng thái, hủy, tổng quan, xóa, tra cứu |
| Playwright | 42 | Luồng mua, kiểm tra visual/brand, responsive overflow, geometry |
| **Tổng** | **109** | — |

30 ảnh chụp toàn trang trên 6 trang × 5 kích cỡ màn hình (390/768/1024/1440/1920px), kèm kiểm tra căn chỉnh container, vị trí footer và overflow ngang.

Ba lần chạy độc lập: 126/126 Playwright tests, không có lỗi ngẫu nhiên.

---

## Phát triển với AI

Dự án được xây bằng **Kiro** (IDE) với workflow **AgentWorks**. AgentWorks chia quá trình thành ba pha (Define, Deliver, Operate) với approval gate và nhật ký audit append-only.

**Trong 90 phút thi đấu:**

- Kiro đọc yêu cầu, brand guide và tech stack, đề xuất Lean execution plan
- Mỗi stage tạo tài liệu trước khi viết code (requirements.md, execution-plan.md, functional design)
- Implementation theo 9 bước có thứ tự; commit sau mỗi milestone hoạt động
- Toàn bộ quyết định được ghi trong [`agentworks-docs/audit.md`](agentworks-docs/audit.md)

**Sau thi đấu:**

- Chu kỳ AgentWorks thứ hai trên `enhancement/premium-ui` cho UI premium, compare module, test isolation
- Các lệnh sandbox bị chặn được xử lý bằng cách cung cấp lệnh PowerShell ngoài thay vì thử lại liên tục

| Tài liệu | Đường dẫn |
|---|---|
| Yêu cầu | [agentworks-docs/define/requirements/requirements.md](agentworks-docs/define/requirements/requirements.md) |
| Kế hoạch thực hiện | [agentworks-docs/define/plans/execution-plan.md](agentworks-docs/define/plans/execution-plan.md) |
| Thiết kế chức năng | [agentworks-docs/deliver/web-shop/functional-design/](agentworks-docs/deliver/web-shop/functional-design/) |
| Nhật ký audit | [agentworks-docs/audit.md](agentworks-docs/audit.md) |
| Tóm tắt verification | [agentworks-docs/deliver/build-and-verify/build-and-verify-summary.md](agentworks-docs/deliver/build-and-verify/build-and-verify-summary.md) |

---

## Lịch sử commit thi đấu

> Múi giờ UTC+7 (Hồ Chí Minh). Session thi đấu: **5 tháng 12, 2026**.

| Commit | Giờ | Nội dung |
|---|---|---|
| `5ddc46a` | 10:18 | Define: hoàn thành functional design |
| `dcd3260` | 10:26 | Build: FastAPI backend, rules, API, pytest |
| `fa50573` | 10:37 | Build: React store và admin, Vitest, Playwright |
| `437e05f` | 10:59 | Test: hoàn thành build và verification |
| `4366246` | 11:11 | Deploy: finalize AgentWorks và submission |
| **`5d7ebfe`** | **11:24** | **Enhance: admin overview, xóa sản phẩm, tra cứu, so sánh (53/53 tests)** |

**Bài nộp thi đấu:** `main` tại [`5d7ebfe`](https://github.com/HuynhHao080/take-ownership/commit/5d7ebfe) — 53/53 tests, 8/8 tiêu chí, đầy đủ 9 bonus.

**Sau thi đấu:** `enhancement/premium-ui` — UI premium, 109/109 tests. Không tính vào điểm.

---

## Tác giả

**HuynhHao080** — [github.com/HuynhHao080](https://github.com/HuynhHao080) · [linkedin.com/in/huynhnhuthao](https://www.linkedin.com/in/huynhnhuthao/)

Repository nộp bài: [github.com/HuynhHao080/take-ownership](https://github.com/HuynhHao080/take-ownership)

---

## Lời cảm ơn

Cảm ơn **AWS Vietnam**, **AWS First Cloud Journey** và ban tổ chức AWS re:Invent 2026 Watch & Build Party tại Thành phố Hồ Chí Minh vì đã thiết kế một đề thi thú vị và có cấu trúc rõ ràng.

Yêu cầu và starter repository được chuẩn bị bởi ban tổ chức. Ảnh thiết bị từ Wikimedia Commons; thông tin tác quyền tại [`seed/images/CREDITS.md`](seed/images/CREDITS.md). Ảnh cover là AI-generated. AgentWorks bởi [github.com/the-khiem7/AgentWorks](https://github.com/the-khiem7/AgentWorks).

---

*[Hướng dẫn thử thách → README.vi.md](README.vi.md) · [English → SHOWCASE.md](SHOWCASE.md)*
