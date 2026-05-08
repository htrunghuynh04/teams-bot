# Policy Supporting Chatbot — Use Case Spec

## Version Control

| Version | Date       | Author      | Changes       |
| ------- | ---------- | ----------- | ------------- |
| 0.1     | 2026-04-28 | [Tên người soạn] | Initial draft |

---

## 1. Thông tin chung

| Mục                                  | Nội dung                                                                                                                                                                                                                                                                                                                       |
| ------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| **Use Case ID**                      | UC-PB-01                                                                                                                                                                                                                                                                                                                       |
| **Tên Use Case**                     | Tra cứu chính sách nội bộ qua MS Teams, tự động escalate đến HR khi câu hỏi vượt phạm vi tài liệu                                                                                                                                                                                                                              |
| **Phiên bản / Ngày**                 | 0.1 / 2026-04-28                                                                                                                                                                                                                                                                                                               |
| **Mục đích**                         | Xây dựng chatbot trên MS Teams cho nhân viên NOIS để tra cứu chính sách / quy trình HR / guideline công ty bằng tiếng Việt. Khi câu hỏi vượt phạm vi tài liệu, bot tạo ticket vào HRM (`hrm.nois.vn`) để HR xử lý trực tiếp.                                                                                                    |
| **Phạm vi**                          | Bot chạy trên Microsoft Teams (single tenant NOIS), backend Node.js (BotFramework + restify), tích hợp AIQuinta agent (qua REST + SSE) và HRM nội bộ. Phase 1 chỉ escalate qua HRM. Phase 2 mở rộng sang email `hr@nois.vn`.                                                                                                    |
| **Tóm tắt (Summary)**                | Nhân viên gõ câu hỏi → bot gửi sang AIQuinta → AIQuinta trả lời dựa trên tài liệu policy đã train → bot trả về Teams. Nếu reply chứa keyword "vượt phạm vi" → bot hỏi xác nhận → tạo ticket trong HRM kèm lịch sử hội thoại.                                                                                                    |
| **Mô tả vấn đề (Problem Statement)** | Hiện tại nhân viên hỏi chính sách bằng cách (1) tìm trong file Word/PDF đã share, hoặc (2) hỏi trực tiếp HR qua chat/email. Cách 1 mất thời gian, cách 2 làm HR bị làm phiền với câu hỏi lặp lại. [CHỜ HR XÁC NHẬN: tần suất câu hỏi/tuần, % câu hỏi lặp lại, thời gian HR phải dành cho việc trả lời câu hỏi nội bộ mỗi tuần]. |

---

## 2. Stakeholders & Actor

### 2.1 Stakeholders

| Vai trò                | Trách nhiệm                                                                       |
| ---------------------- | --------------------------------------------------------------------------------- |
| **Primary Actor**      | Nhân viên NOIS — người đặt câu hỏi về policy/HR/guideline                         |
| **Secondary Actor(s)** | HR team — nhận ticket trong HRM khi câu hỏi vượt phạm vi tài liệu                 |
| **Người phê duyệt**    | [CHỜ XÁC NHẬN: ai là người phê duyệt go-live — HR Manager? IT Manager? PM?]       |
| **Đội ngũ phát triển** | Team intern NOIS — phát triển bot Teams, tích hợp AIQuinta, tích hợp HRM          |
| **Quản trị hệ thống**  | IT team NOIS — quản lý Azure Bot Service, manifest Teams, AIQuinta agent, credentials |

### 2.2 Hệ thống / Công cụ tương tác

| Công cụ / Hệ thống   | Mục đích                                                | Input / Output                                                            |
| -------------------- | ------------------------------------------------------- | ------------------------------------------------------------------------- |
| **MS Teams**         | Giao diện chat của nhân viên                            | Input: tin nhắn của user. Output: phản hồi bot                            |
| **Azure Bot Service**| Routing tin nhắn giữa Teams và backend bot              | Input: activity từ Teams. Output: gọi `/api/messages`                     |
| **AIQuinta Agent**   | Trả lời câu hỏi dựa trên tài liệu policy đã train       | Input: prompt + threadId. Output: SSE stream câu trả lời                  |
| **HRM (`hrm.nois.vn`)** | Nhận ticket khi escalate                              | Input: ticket payload. Output: ticket ID + status [CHỜ schema từ HRM admin]|
| **Email (Phase 2)**  | Backup channel — gửi tới `hr@nois.vn`                   | Output: HTML email                                                        |

---

## 3. Pain Points

### Pain Point 1: Nhân viên mất thời gian tự tra cứu chính sách

- **Mô tả:** Tài liệu policy NOIS hiện ở dạng file (Word/PDF) phân tán trong các thư mục share. Nhân viên muốn hỏi 1 câu phải mở nhiều file, search keyword thủ công.
- **Tác động:** Giảm năng suất, nhân viên ngại tra cứu → làm sai policy.
- **Tần suất:** [CHỜ HR XÁC NHẬN: ước tính số câu hỏi/nhân viên/tháng]
- **Chi phí (ước tính):** [CHỜ HR XÁC NHẬN: thời gian trung bình mỗi lần tra cứu]
- **Người bị ảnh hưởng:** Toàn bộ nhân viên NOIS

### Pain Point 2: HR bị làm phiền với câu hỏi lặp lại

- **Mô tả:** Nhân viên thường ping HR qua Teams/email để hỏi các câu cơ bản đã có trong tài liệu (giờ làm, ngày nghỉ, quy trình xin phép...).
- **Tác động:** HR mất thời gian trả lời câu hỏi đã được trả lời nhiều lần, không tập trung được vào công việc chuyên sâu.
- **Tần suất:** [CHỜ HR XÁC NHẬN]
- **Chi phí (ước tính):** [CHỜ HR XÁC NHẬN: số giờ HR/tuần dành cho Q&A nội bộ]
- **Người bị ảnh hưởng:** HR team

### Pain Point 3: Không có audit trail cho các câu hỏi vượt phạm vi

- **Mô tả:** Khi câu hỏi nhân viên vượt phạm vi tài liệu, hiện không có cơ chế ghi lại để (1) HR xử lý theo quy trình chính thức, (2) data team biết câu hỏi nào nên bổ sung vào tài liệu.
- **Tác động:** Câu hỏi quan trọng có thể bị bỏ sót hoặc xử lý không đồng nhất giữa các HR khác nhau.
- **Tần suất:** [CHỜ HR XÁC NHẬN]
- **Chi phí (ước tính):** [CHỜ HR XÁC NHẬN]
- **Người bị ảnh hưởng:** HR team, nhân viên có câu hỏi đặc thù

---

## 4. Workflow

### 4.1 As-Is (Hiện trạng)

**Mô tả tổng quan:** Nhân viên có câu hỏi → mở file policy hoặc ping HR → HR đọc câu hỏi và trả lời thủ công → câu hỏi không được lưu tập trung.

**Preconditions:** Nhân viên có quyền truy cập thư mục share chứa tài liệu policy, và/hoặc có liên hệ HR qua Teams/email.

**Trigger:** Nhân viên cần biết một thông tin về policy/quy trình.

| Bước | Tên bước                          | Actor         | Công cụ              | Mô tả chi tiết                                                                               | Thời gian      |
| ---- | --------------------------------- | ------------- | -------------------- | -------------------------------------------------------------------------------------------- | -------------- |
| 1    | Tìm trong tài liệu                | Nhân viên     | Word/PDF, OneDrive   | Mở file policy, Ctrl+F tìm keyword                                                           | 5-15 phút      |
| 2a   | Tìm thấy → đọc và áp dụng         | Nhân viên     | Word/PDF             | Đọc đoạn tài liệu, hiểu, áp dụng                                                             | 2-5 phút       |
| 2b   | Không tìm thấy → hỏi HR           | Nhân viên     | Teams/Email          | Gửi tin nhắn / email cho HR                                                                  | 1-2 phút       |
| 3    | HR đọc câu hỏi và trả lời         | HR            | Teams/Email          | HR phải tạm dừng việc đang làm, đọc, trả lời                                                 | 5-15 phút      |
| 4    | Nhân viên nhận trả lời            | Nhân viên     | Teams/Email          | Có thể có follow-up question                                                                 | 0-5 phút       |

**Alternative / Exception:** Nếu HR không online → nhân viên chờ tới khi HR rep, có thể vài giờ.

**Postconditions:** Nhân viên có câu trả lời. Câu hỏi không được ghi lại tập trung.

**Nỗ lực As-Is:**
- Mỗi câu hỏi tự tra cứu: [CHỜ HR XÁC NHẬN]
- Mỗi câu hỏi qua HR: [CHỜ HR XÁC NHẬN]
- HR mỗi tuần dành cho Q&A nội bộ: [CHỜ HR XÁC NHẬN]

---

### 4.2 To-Be (Khi áp dụng PolicyBot)

**Mô tả tổng quan:** Nhân viên chat trực tiếp với PolicyBot trong Teams → bot trả lời tức thì dựa trên tài liệu đã train. Câu hỏi vượt phạm vi → bot tự tạo ticket trong HRM.

**Preconditions:**
- Nhân viên có account NOIS, đã được add vào team/chat chứa PolicyBot
- AIQuinta agent đã được train với tài liệu policy NOIS
- HRM đã cấp endpoint API + credential cho bot

**Trigger:** Nhân viên gửi tin nhắn cho PolicyBot trong Teams.

| Bước | Tên bước                         | Actor                  | Công cụ                  | Mô tả chi tiết                                                                                                                | Cải tiến so với As-Is               | Thời gian   |
| ---- | -------------------------------- | ---------------------- | ------------------------ | ----------------------------------------------------------------------------------------------------------------------------- | ----------------------------------- | ----------- |
| 1    | Mở chat với PolicyBot            | Nhân viên              | MS Teams                 | Gõ câu hỏi tự nhiên                                                                                                           | Không phải mở file                  | < 5 giây    |
| 2    | Bot gửi câu hỏi sang AIQ          | Hệ thống               | BotFramework → AIQuinta  | Gắn `threadId` để giữ context đa lượt; gửi qua REST + SSE                                                                     | Tự động                             | < 1 giây    |
| 3    | AIQ trả lời dựa trên tài liệu    | Hệ thống               | AIQuinta                 | LLM tra tài liệu đã index, sinh câu trả lời tiếng Việt                                                                        | Trả lời tức thì 24/7                | 2-10 giây   |
| 4    | Bot hiển thị câu trả lời          | Nhân viên + Hệ thống   | MS Teams                 | Bot stream phản hồi qua `continueConversation`                                                                                | Không phải chờ HR                   | < 1 giây    |
| 5    | Nhân viên đọc, hỏi tiếp (nếu cần) | Nhân viên              | MS Teams                 | Multi-turn — bot giữ thread context tự động                                                                                   | Không phải lặp lại context          | -           |

**Alternative Flow A — Escalation tự động (câu hỏi vượt phạm vi):**
- A1. Bot phát hiện câu trả lời chứa keyword vượt phạm vi (`[ESCALATE]`, "không tìm thấy trong tài liệu", "vượt phạm vi", "liên hệ HR"...)
- A2. Bot append câu hỏi: "Câu hỏi này có thể cần HR hỗ trợ trực tiếp. Bạn có muốn gửi yêu cầu cho HR không? (Có / Không)"
- A3. Nhân viên trả lời "Có" → Bot gọi API HRM tạo ticket với payload: tên nhân viên, câu hỏi cuối, câu trả lời bot, lịch sử hội thoại
- A4. Bot xác nhận: "Đã gửi yêu cầu cho HR. Bộ phận HR sẽ liên hệ bạn sớm nhất có thể."

**Alternative Flow B — Escalation thủ công:**
- B1. Nhân viên gõ lệnh `/ticket`
- B2. Bot dùng câu hỏi/trả lời gần nhất để tạo ticket trong HRM

**Alternative Flow C — Reset thread:**
- C1. Nhân viên gõ `/reset`
- C2. Bot xoá `threadId` và conversation log → bắt đầu hội thoại mới

**Exception Flows:**
- E-1. AIQuinta lỗi/timeout → bot trả "Xin lỗi, tôi đang gặp sự cố. Vui lòng thử lại sau."
- E-2. HRM API lỗi khi tạo ticket → bot trả "Không thể gửi yêu cầu lúc này. Vui lòng liên hệ HR trực tiếp."

**Postconditions:**
- Câu hỏi-trả lời được lưu trong conversation log in-memory (TTL 24h, max 100 entry/conversation)
- Nếu escalate: ticket xuất hiện trong HRM, HR team được thông báo theo cấu hình HRM

**Nỗ lực To-Be:**
- Câu hỏi → trả lời: < 15 giây
- Escalation → ticket trong HRM: < 30 giây
- HR mỗi tuần dành cho Q&A nội bộ: [Mục tiêu — CHỜ HR XÁC NHẬN benchmark]

---

### 4.3 So sánh As-Is vs To-Be

| Bước                       | As-Is                              | To-Be                                  | Cải tiến                                  |
| -------------------------- | ---------------------------------- | -------------------------------------- | ----------------------------------------- |
| Tra cứu thông tin policy   | Mở file → Ctrl+F → đọc (5-15 phút) | Chat tự nhiên với bot (< 15 giây)      | ~95% thời gian                            |
| Hỏi HR                     | Ping HR, chờ trả lời (5 phút - vài giờ) | Bot trả lời tức thì 24/7              | Loại bỏ thời gian chờ                     |
| Câu hỏi vượt phạm vi       | Không có audit trail               | Ticket trong HRM với lịch sử đầy đủ    | Audit trail + xử lý đồng nhất             |
| HR workload Q&A nội bộ     | [CHỜ HR XÁC NHẬN]                  | [CHỜ HR XÁC NHẬN benchmark mục tiêu]   | Giảm câu hỏi lặp lại                      |

---

## 5. Thông số đầu vào & Nguồn dữ liệu

### 5.1 Thông số đầu vào

| Thông số                          | Nguồn          | Mô tả                                                                  | Bắt buộc? |
| --------------------------------- | -------------- | ---------------------------------------------------------------------- | --------- |
| Câu hỏi của nhân viên             | MS Teams       | Text tự nhiên, tiếng Việt                                              | Có        |
| Conversation ID (Teams)           | MS Teams       | Định danh phiên chat, dùng để map sang `threadId` của AIQ              | Có        |
| Tên nhân viên                     | Teams Activity | Lấy từ `context.activity.from.name`                                    | Có        |
| Lệnh đặc biệt                     | MS Teams       | `/reset`, `/ticket`                                                    | Không     |

### 5.2 Nguồn dữ liệu cho tính toán

| Dữ liệu                            | Nguồn hệ thống      | Trường / Ghi chú                                                                       |
| ---------------------------------- | ------------------- | -------------------------------------------------------------------------------------- |
| Tài liệu policy NOIS               | AIQuinta vector DB  | Đã được index sẵn — danh sách tài liệu cụ thể [CHỜ HR cung cấp + IT confirm đã upload] |
| Thread context AIQ                 | AIQuinta API        | `threadId` lưu trong `Map<conversationId, threadId>` in-memory tại bot                 |
| Conversation log                   | Bot in-memory       | `Map<conversationId, ChatEntry[]>` — TTL 24h, max 100 entry/conversation               |
| HRM ticket schema                  | HRM API             | [CHỜ HRM admin cung cấp endpoint + schema body + auth method]                          |

---

## 6. Quy trình lựa chọn & Tiêu chí chấm điểm

> **Note:** Use case này KHÔNG phải bài toán phân bổ máy móc/optimization. Section 6 trong template gốc dùng cho bài toán production scheduling (chọn máy tối ưu), không áp dụng trực tiếp cho PolicyBot.
>
> Tuy nhiên, có một quyết định tương đương cần document: **logic phát hiện câu hỏi vượt phạm vi (Escalation Detection)**.

### 6.1 Logic Escalation Detection

> Bot quyết định có gọi HR hay không dựa trên text matching keyword trong câu trả lời của AIQuinta.

| Bước                         | Nội dung                                                                                | As-Is              | To-Be                                                  |
| ---------------------------- | --------------------------------------------------------------------------------------- | ------------------ | ------------------------------------------------------ |
| **6.1.1 Nhận reply từ AIQ**  | Bot nhận text reply qua SSE stream                                                      | N/A                | Auto                                                   |
| **6.1.2 Match keyword**      | So sánh reply với danh sách keyword vượt phạm vi                                        | HR đọc thủ công    | Auto match (case-insensitive)                          |
| **6.1.3 Quyết định**         | Nếu match → đề xuất escalation; nếu không → trả thẳng câu trả lời                       | HR quyết định      | Auto + xác nhận từ user                                |

### 6.2 Tiêu chí Escalation (keywords đang dùng)

Hiện tại hard-code trong `bot.ts`:

| #   | Keyword                          | Ý nghĩa                                                                                       |
| --- | -------------------------------- | --------------------------------------------------------------------------------------------- |
| 1   | `[ESCALATE]`                     | Tag tường minh — agent chủ động flag                                                          |
| 2   | `liên hệ HR`                     | Agent đề xuất user liên hệ HR                                                                 |
| 3   | `liên hệ bộ phận`                | Agent đề xuất liên hệ bộ phận khác                                                            |
| 4   | `liên hệ phòng`                  | Tương tự                                                                                      |
| 5   | `vượt phạm vi`                   | Agent thừa nhận câu hỏi vượt phạm vi tài liệu                                                 |
| 6   | `ngoài phạm vi`                  | Tương tự                                                                                      |
| 7   | `không có thông tin`             | Agent không có thông tin                                                                      |
| 8   | `không tìm thấy trong tài liệu`  | Agent không tìm được trong tài liệu                                                           |
| 9   | `cần sự hỗ trợ từ`               | Agent đề xuất hỗ trợ con người                                                                |

**Hạn chế hiện tại:** match text fuzzy → có false positive/negative. **Hướng tối ưu (phase sau):** yêu cầu AIQ trả flag cấu trúc (JSON `{ "escalate": true, "reason": "..." }`) thay vì text match.

### 6.3 Tiêu chí bổ sung (Suggested)

| #   | Tiêu chí                                   | Ý nghĩa                                                                                                                  | Áp dụng? |
| --- | ------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------ | -------- |
| 1   | **Confidence score từ AIQ**                | Nếu AIQ trả về confidence < threshold → escalate (cần AIQ expose chỉ số này)                                             | [ ]      |
| 2   | **Số lượt user hỏi lặp lại**               | User hỏi lại 2-3 lần cùng chủ đề trong 1 thread → có thể bot không trả lời thoả đáng → escalate                          | [ ]      |
| 3   | **Negative feedback từ user**              | Thêm reaction 👍/👎 dưới mỗi reply; nếu 👎 → đề xuất escalate                                                            | [ ]      |
| 4   | **Topic classifier**                       | Phân loại câu hỏi theo chủ đề (lương, BHXH, nghỉ phép...) → topic không có trong tài liệu → escalate                     | [ ]      |
| 5   | **Câu hỏi cần dữ liệu cá nhân**            | Câu hỏi liên quan đến số liệu cụ thể của user (lương cá nhân, ngày nghỉ còn lại) → bắt buộc escalate (bot không có quyền) | [ ]      |

---

## 7. Business Rules

| #     | Rule                                | Mô tả chi tiết                                                                                          | Áp dụng khi                          |
| ----- | ----------------------------------- | ------------------------------------------------------------------------------------------------------- | ------------------------------------ |
| BR-1  | Single tenant                       | Bot chỉ phục vụ user trong tenant NOIS (tenant ID `5e2a3cbd-...`)                                       | Mọi tin nhắn                         |
| BR-2  | Phase 1 chỉ HRM                     | Escalation Phase 1 chỉ tạo ticket HRM. Email được implement ở Phase 2.                                  | Khi escalate                         |
| BR-3  | Email backup nhận chung             | Khi Phase 2 bật email, gửi tới `hr@nois.vn` (mail dùng chung HR team)                                  | Phase 2                              |
| BR-4  | Multi-turn thread                   | Bot giữ context qua `threadMap`. User gõ `/reset` để xoá thread                                         | Mọi hội thoại                        |
| BR-5  | Conversation log retention          | Log in-memory, TTL 24h, max 100 entry/conversation                                                      | Mọi hội thoại                        |
| BR-6  | Confirmation trước khi escalate     | Bot KHÔNG tự tạo ticket — phải hỏi "Có/Không" trước, hoặc user gõ `/ticket`                             | Khi reply match keyword escalate     |
| BR-7  | Tài liệu chính thức = AIQuinta only | Bot KHÔNG search Internet, KHÔNG hallucinate — chỉ dùng tài liệu trong AIQuinta                         | Mọi câu hỏi                          |
| BR-8  | Ticket payload đầy đủ context       | Ticket gửi sang HRM bao gồm: tên user, câu hỏi cuối, reply bot, toàn bộ history hội thoại              | Khi tạo ticket                       |
| BR-9  | Audit trail                         | [CHỜ HR XÁC NHẬN: yêu cầu lưu lại thế nào? trong HRM hay log riêng?]                                    | Mọi escalation                       |
| BR-10 | GDPR/PDPA                           | [CHỜ legal/HR confirm: được phép log nội dung chat của nhân viên trong bao lâu? cần consent không?]    | Mọi hội thoại                        |

---

## 8. Validation & Constraints

| #    | Rule                            | Mô tả                                                                       | Xử lý khi vi phạm                                       |
| ---- | ------------------------------- | --------------------------------------------------------------------------- | ------------------------------------------------------- |
| V-1  | Tin nhắn không rỗng             | Bot bỏ qua tin nhắn rỗng/whitespace                                         | Không phản hồi                                          |
| V-2  | User trong tenant NOIS          | Single tenant — Azure Bot Service tự reject user ngoài tenant               | Teams báo lỗi auth                                      |
| V-3  | AIQuinta credentials hợp lệ     | `AIQ_API_KEY` và `AIQ_AGENT_ID` phải có trong `.env`                        | Bot trả "đang gặp sự cố"                                |
| V-4  | HRM credentials hợp lệ          | [CHỜ HRM admin cung cấp credential format]                                  | Bot trả "không thể gửi yêu cầu lúc này"                 |
| V-5  | Confirmation trước escalate     | User phải gõ "Có/yes/ok/đồng ý" để xác nhận escalation                      | Nếu trả "Không" → huỷ escalation                        |
| V-6  | Lệnh đặc biệt được parse đúng   | `/reset` và `/ticket` (case-insensitive)                                    | Sai lệnh → xử lý như tin nhắn thường                    |
| V-7  | Conversation log size           | Tối đa 100 entry/conversation                                               | Auto-prune entry cũ nhất                                |
| V-8  | Conversation TTL                | Sau 24h không hoạt động → xoá log                                           | Sweep mỗi giờ                                           |
| V-9  | XSS trong email body (Phase 2)  | Escape mọi user/bot text khi đưa vào HTML email                             | Đã apply `escapeHtml()` trong `ticketService.ts`        |
| V-10 | XSS trong HRM payload           | [CHỜ HRM admin xác nhận content-type và escape requirement]                 | Theo spec HRM                                           |

---

## 9. UI/UX

### 9.1 Giao diện

- **Kênh:** MS Teams (personal, team, groupchat scopes — theo manifest)
- **Format tin nhắn:** Plain text + Markdown (bold, list)
- **Welcome message** khi user mới được add: hiển thị mục đích bot + danh sách lệnh hỗ trợ (`/reset`, `/ticket`)
- **Typing indicator:** bot gửi `typing` activity khi đang chờ AIQ trả lời

### 9.2 Trải nghiệm

- **Response time target:** < 15 giây cho 95% câu hỏi
- **Hội thoại tự nhiên:** user không cần gõ command đặc biệt cho câu hỏi thông thường
- **Multi-turn:** bot nhớ context trong thread cho đến khi `/reset` hoặc TTL 24h
- **Confirmation rõ ràng:** trước khi tạo ticket, bot luôn hỏi "Có/Không" (tránh user vô tình tạo ticket nhầm)

### 9.3 Hiển thị kết quả — Phản hồi Bot

| Tên trường           | Mô tả                                                                              | Rule                                                       |
| -------------------- | ---------------------------------------------------------------------------------- | ---------------------------------------------------------- |
| Câu trả lời          | Nội dung text từ AIQ                                                               | Stream từ SSE, ghép thành 1 message                        |
| Đề xuất escalation   | Append "Bạn có muốn gửi yêu cầu cho HR không? (Có / Không)" sau câu trả lời       | Chỉ khi reply match keyword                                |
| Xác nhận ticket sent | "Đã gửi yêu cầu cho HR. Bộ phận HR sẽ liên hệ bạn sớm nhất có thể."               | Sau khi gọi HRM API thành công                             |
| Welcome message      | Giới thiệu bot + danh sách lệnh                                                    | Trigger: `onMembersAdded` (user mới)                       |
| Reset confirmation   | "Đã reset cuộc trò chuyện..."                                                      | Sau lệnh `/reset`                                          |

---

## 10. Dữ liệu đầu vào & đầu ra (chi tiết kỹ thuật)

### 10.1 Input

| Nguồn         | Trường                | Kiểu dữ liệu | Đơn vị | Ghi chú                                  |
| ------------- | --------------------- | ------------ | ------ | ---------------------------------------- |
| Teams         | `activity.text`       | String       |        | Câu hỏi của user (UTF-8)                 |
| Teams         | `conversation.id`     | String       |        | Định danh hội thoại                      |
| Teams         | `from.name`           | String       |        | Tên hiển thị của user                    |
| Teams         | `from.id`             | String       |        | AAD object ID của user                   |
| `.env`        | `MICROSOFT_APP_ID`    | UUID         |        | Bot ID                                   |
| `.env`        | `AIQ_API_KEY`         | String       |        | API key của AIQuinta                     |
| `.env`        | `AIQ_AGENT_ID`        | UUID         |        | ID agent đã train                        |
| `.env`        | `HRM_*`               | [CHỜ HRM admin định nghĩa] |   |                                          |

### 10.2 Output

| Loại                          | Trường                                                                                                | Mô tả                                            |
| ----------------------------- | ----------------------------------------------------------------------------------------------------- | ------------------------------------------------ |
| Tin nhắn Teams (text reply)   | `text`                                                                                                | Câu trả lời từ AIQ, có thể có Markdown           |
| Tin nhắn Teams (escalation)   | `text` = câu trả lời + prompt confirmation                                                            | Khi match keyword escalate                       |
| HRM Ticket payload            | [CHỜ HRM admin: schema cụ thể — title, description, requester, category, priority, attachments...]   | Khi escalate                                     |
| Console log                   | `[Ticket] Đã gửi ticket cho HR: <userName>` / `AIQ error: ...`                                        | Audit + debugging                                |

---

## 11. Requirements

### 11.1 Functional Requirements

| ID    | Mô tả                                                                                                  | Ưu tiên     |
| ----- | ------------------------------------------------------------------------------------------------------ | ----------- |
| FR-1  | Bot nhận tin nhắn từ MS Teams qua endpoint `/api/messages`                                             | Must        |
| FR-2  | Bot gửi câu hỏi user sang AIQuinta agent qua REST + SSE                                                | Must        |
| FR-3  | Bot giữ multi-turn context qua `threadId` mapping từ `conversationId`                                  | Must        |
| FR-4  | Bot hiển thị reply qua `continueConversation` (async pattern)                                          | Must        |
| FR-5  | Bot phát hiện reply vượt phạm vi qua keyword matching                                                  | Must        |
| FR-6  | Bot hỏi user xác nhận trước khi tạo ticket                                                             | Must        |
| FR-7  | Bot tạo ticket trong HRM khi user xác nhận hoặc gõ `/ticket`                                           | Must        |
| FR-8  | Bot hỗ trợ lệnh `/reset` để xoá thread context                                                         | Must        |
| FR-9  | Bot lưu conversation log in-memory với TTL 24h, max 100 entry                                          | Must        |
| FR-10 | Bot welcome message khi user mới được add                                                              | Must        |
| FR-11 | (Phase 2) Bot gửi email backup tới `hr@nois.vn`                                                        | Should      |
| FR-12 | Bot escape XSS trong nội dung gửi sang HRM/email                                                       | Must        |
| FR-13 | Bot hiển thị typing indicator khi đang chờ AIQ                                                         | Should      |
| FR-14 | Bot graceful error message khi AIQ/HRM lỗi                                                             | Must        |
| FR-15 | Bot expose chế độ debug log để audit hội thoại                                                         | Could       |

### 11.2 Non-Functional Requirements

| ID    | Category        | Mô tả                                                  | Target                                  |
| ----- | --------------- | ------------------------------------------------------ | --------------------------------------- |
| NFR-1 | Performance     | Thời gian phản hồi câu hỏi đơn giản                    | < 15 giây cho 95% requests              |
| NFR-2 | Performance     | Thời gian tạo ticket HRM                               | < 30 giây                               |
| NFR-3 | Usability       | Câu trả lời tiếng Việt, ngữ pháp tự nhiên              | [CHỜ HR đánh giá chất lượng AIQ output] |
| NFR-4 | Reliability     | Uptime bot                                             | > 99% (giờ làm việc)                    |
| NFR-5 | Security        | Auth qua Azure AD single tenant                        | Bắt buộc                                |
| NFR-6 | Security        | API key/secret lưu trong env, không commit             | Bắt buộc                                |
| NFR-7 | Scalability     | Số user đồng thời                                      | [CHỜ ước lượng — toàn bộ NOIS staff]    |
| NFR-8 | Maintainability | Tách module rõ ràng (`bot.ts`, `aiqClient.ts`, `ticketService.ts`, `conversationLog.ts`) | Code review pass                        |
| NFR-9 | Observability   | Log lỗi AIQ/HRM ra console + Application Insights      | [CHỜ confirm có dùng App Insights không] |

---

## 12. Xử lý lỗi & Ngoại lệ

| #   | Tình huống                          | Mô tả                                                                                | Cách xử lý                                                                              |
| --- | ----------------------------------- | ------------------------------------------------------------------------------------ | --------------------------------------------------------------------------------------- |
| E-1 | AIQuinta timeout                    | AIQ không trả lời trong N giây                                                       | Bot trả "Xin lỗi, tôi đang gặp sự cố. Vui lòng thử lại sau." + log error                |
| E-2 | AIQuinta SSE malformed              | Response không parse được                                                            | Skip line, ghép phần parse được; nếu textBuffer rỗng → reject + error message            |
| E-3 | HRM API lỗi khi tạo ticket          | 4xx/5xx, network down                                                                | Bot trả "Không thể gửi yêu cầu lúc này. Vui lòng liên hệ HR trực tiếp." + log error      |
| E-4 | User trả lời không rõ Có/Không       | User reply trong trạng thái pendingEscalation với text khác                          | Default: huỷ pending, tiếp tục như tin nhắn mới                                          |
| E-5 | Bot Service auth fail               | App ID/Secret sai, tenant không khớp                                                 | Teams hiển thị lỗi "Bot is not available" — IT cần check `.env`                         |
| E-6 | conversation log overflow            | > 100 entry                                                                          | Auto-prune entry cũ nhất                                                                |
| E-7 | Memory leak (instance restart)      | Bot restart → mất `threadMap`/`pendingEscalation`                                    | Acceptable trong Phase 1 (in-memory). Phase 2 có thể chuyển Redis/Azure Table.          |

---

## 13. Test Cases

| TC ID  | Category         | Mô tả                                                          | Điều kiện                                            | Kết quả mong đợi                                                  |
| ------ | ---------------- | -------------------------------------------------------------- | ---------------------------------------------------- | ----------------------------------------------------------------- |
| TC-01  | Happy path       | User hỏi câu cơ bản (có trong tài liệu)                        | "Quy trình xin nghỉ phép?"                           | Bot trả lời đầy đủ từ tài liệu < 15s                              |
| TC-02  | Multi-turn       | Hỏi tiếp dựa trên câu trước                                    | Câu 1 + câu 2 follow-up                              | Bot hiểu context của câu 2                                        |
| TC-03  | Escalation auto  | AIQ trả "không tìm thấy trong tài liệu"                         | Câu hỏi vượt phạm vi                                 | Bot append "Bạn có muốn gửi cho HR không?"                        |
| TC-04  | Escalation yes   | User trả "Có" sau khi bot đề xuất                              | TC-03 + reply "Có"                                   | Bot tạo ticket HRM, trả "Đã gửi yêu cầu cho HR..."                |
| TC-05  | Escalation no    | User trả "Không"                                               | TC-03 + reply "Không"                                | Bot huỷ pending, trả "OK, nếu cần hỗ trợ..."                      |
| TC-06  | Manual ticket    | User gõ `/ticket` sau câu hỏi vượt phạm vi                     | Có pending escalation                                | Bot tạo ticket                                                    |
| TC-07  | `/ticket` empty  | User gõ `/ticket` mà không có pending                          | Không có pending                                     | Bot hướng dẫn "Bạn muốn gửi yêu cầu gì..."                        |
| TC-08  | Reset            | User gõ `/reset`                                               | Có thread đang dùng                                  | Bot xoá thread, trả "Đã reset..."                                 |
| TC-09  | Welcome          | User mới được add vào team                                     | `onMembersAdded`                                     | Bot gửi welcome message với danh sách lệnh                        |
| TC-10  | AIQ down         | AIQ API timeout                                                | Mock AIQ không trả lời                               | Bot trả error message graceful                                    |
| TC-11  | HRM down         | HRM API trả 500                                                | Mock HRM error                                       | Bot trả "Không thể gửi yêu cầu lúc này."                          |
| TC-12  | XSS escape       | Câu hỏi/reply chứa `<script>`                                  | Trigger escalation                                   | Email/HRM payload có `&lt;script&gt;`, không bị execute            |
| TC-13  | Memory cap       | Add > 100 entry vào conversation log                           | Add 105 entries                                      | Log giữ 100 entries cuối, drop 5 entries đầu                      |
| TC-14  | Memory TTL       | Conversation không hoạt động > 24h                             | Wait 24h + 1 phút                                    | Sweep job xoá log conversation đó                                 |
| TC-15  | Concurrency      | Nhiều user hỏi đồng thời                                       | [CHỜ ước lượng load — load test với N user]          | Bot phản hồi đúng từng thread, không trộn context                 |

---

## 14. Nỗ lực & KPIs

### 14.1 So sánh nỗ lực

| Mục                                       | As-Is                            | To-Be              | Giảm                              |
| ----------------------------------------- | -------------------------------- | ------------------ | --------------------------------- |
| Thời gian nhân viên tra cứu policy        | 5-15 phút (tự tìm)               | < 15 giây          | ~95%                              |
| Thời gian chờ HR trả lời câu hỏi đơn giản | 5 phút - vài giờ                 | < 15 giây          | Loại bỏ                           |
| HR workload Q&A nội bộ                    | [CHỜ HR XÁC NHẬN]                | [Mục tiêu chờ HR]  | [Mục tiêu chờ HR]                 |
| Audit trail cho câu hỏi vượt phạm vi      | Không có                         | 100% trong HRM     | Mới                               |

### 14.2 KPIs đo lường

| KPI                          | Mô tả                                                                | Target                              |
| ---------------------------- | -------------------------------------------------------------------- | ----------------------------------- |
| Daily active users           | Số user chat với bot/ngày                                            | [CHỜ HR set baseline sau Phase 1]   |
| Response time (p95)          | Thời gian từ user gửi đến bot reply                                  | < 15 giây                           |
| Escalation rate              | % câu hỏi phải escalate sang HR                                      | [CHỜ baseline — kỳ vọng < 20%]      |
| HR ticket processing time    | Thời gian HR xử lý ticket trong HRM (sau khi nhận)                   | [CHỜ HR set]                        |
| User satisfaction            | Survey ngắn — bot trả lời có hữu ích không                           | [CHỜ HR thiết kế survey]            |
| Câu hỏi lặp lại được giải quyết | % câu hỏi lặp lại không cần HR can thiệp                          | > 80%                               |

### 14.3 Success Criteria

- Bot deploy thành công vào tenant NOIS, sideload manifest trong Teams hoạt động
- Nhân viên hỏi được câu hỏi cơ bản, nhận trả lời từ AIQ < 15 giây
- Câu hỏi vượt phạm vi → ticket xuất hiện trong HRM với context đầy đủ
- HR xác nhận chất lượng câu trả lời AIQ đạt mức chấp nhận được [CHỜ HR đánh giá]
- Giảm số câu hỏi nhân viên ping HR trực tiếp [CHỜ HR đo before/after]

---

## 15. Phụ lục

### 15.1 Glossary

| Thuật ngữ        | Định nghĩa                                                                                         |
| ---------------- | -------------------------------------------------------------------------------------------------- |
| PolicyBot        | Tên bot Teams trong project này                                                                    |
| AIQuinta (AIQ)   | Platform AI agent dùng để trả lời câu hỏi dựa trên tài liệu (`app.aiquinta.ai`)                    |
| HRM              | Hệ thống quản lý HR nội bộ NOIS, host tại `hrm.nois.vn`                                            |
| Thread / threadId | Phiên hội thoại với AIQuinta, giữ context multi-turn                                              |
| Escalation       | Hành động bot tạo ticket HRM khi câu hỏi vượt phạm vi tài liệu                                    |
| `/reset`         | Lệnh user gõ để bắt đầu hội thoại mới (xoá thread)                                                 |
| `/ticket`        | Lệnh user gõ để tạo ticket thủ công                                                                |
| Single tenant    | Bot chỉ phục vụ 1 Azure AD tenant (NOIS)                                                           |

### 15.2 Related Use Cases

- UC-SOP-01: SOP Reading — Hỗ trợ sửa máy tính (cùng nhánh "AI hỗ trợ nhân viên nội bộ")
- UC-RC-01, UC-RC-02: Recruitment Agent (cùng nhánh "AI cho HR")

### 15.3 Tài liệu tham chiếu

- Source code: [`teams-bot/`](../../teams-bot/)
- Bot Framework docs: https://learn.microsoft.com/en-us/azure/bot-service/
- AIQuinta API: [CHỜ link tài liệu chính thức từ AIQuinta]
- HRM API docs: [CHỜ HRM admin cung cấp]

### 15.4 Ví dụ tính toán chi tiết

**Scenario 1 — Câu hỏi có trong tài liệu:**
- User: "Tôi được nghỉ bao nhiêu ngày phép trong năm?"
- Bot → AIQ với `threadId=null` (lần đầu) → AIQ tạo thread mới
- AIQ trả: "Theo Policy 03/2024, nhân viên chính thức được 12 ngày phép/năm..."
- Bot match keyword: KHÔNG match → trả thẳng câu trả lời
- Postcondition: `threadMap[conversationId] = <newThreadId>`, log entry user + bot

**Scenario 2 — Câu hỏi vượt phạm vi → escalate:**
- User: "Tôi muốn xin work-from-home dài hạn từ Đà Lạt được không?"
- Bot → AIQ → AIQ trả: "Tôi không tìm thấy trong tài liệu chính sách hiện tại về work-from-home dài hạn..."
- Bot match keyword `không tìm thấy trong tài liệu` → set `pendingEscalation`
- Bot reply user: "Tôi không tìm thấy trong tài liệu... Câu hỏi này có thể cần HR hỗ trợ trực tiếp. Bạn có muốn gửi yêu cầu cho HR không? (Có / Không)"
- User: "Có"
- Bot → HRM API tạo ticket với payload:
  ```json
  {
    "userName": "Nguyễn Văn A",
    "userQuestion": "Tôi muốn xin work-from-home dài hạn từ Đà Lạt được không?",
    "botReply": "Tôi không tìm thấy trong tài liệu...",
    "conversationLog": "[2026-04-28 14:22] Nhân viên: ...\n[2026-04-28 14:22] PolicyBot: ..."
  }
  ```
- Bot reply: "Đã gửi yêu cầu cho HR. Bộ phận HR sẽ liên hệ bạn sớm nhất có thể."
- Postcondition: ticket xuất hiện trong HRM, `pendingEscalation` cleared

---

## Open Questions tổng hợp

> Danh sách câu hỏi cần HR/IT/HRM admin xác nhận trước khi finalize spec:

### Cần HR team xác nhận
- [ ] Tần suất câu hỏi nội bộ/tuần và % câu hỏi lặp lại (baseline để đo hiệu quả)
- [ ] Thời gian trung bình HR dành cho Q&A nội bộ/tuần
- [ ] Danh sách tài liệu policy chính thức cần index vào AIQuinta
- [ ] Yêu cầu audit trail (lưu log hội thoại bao lâu, trong HRM hay log riêng)
- [ ] Consent/PDPA: được phép log nội dung chat của nhân viên trong bao lâu
- [ ] Thiết kế user satisfaction survey
- [ ] Ai là người phê duyệt go-live (HR Manager? IT Manager?)

### Cần IT/HRM admin xác nhận
- [ ] HRM API endpoint chính xác để tạo ticket (`POST https://hrm.nois.vn/api/...`)
- [ ] Authentication method (API key? Bearer token? OAuth?)
- [ ] Schema body của ticket: field bắt buộc (title, description, category, requester, priority, attachments...)
- [ ] Phân loại ticket trong HRM (category nào? assign vào group nào?)
- [ ] Response format từ HRM API (ticket ID, URL để track?)
- [ ] Có dùng Azure Application Insights không? Nếu có, cần `INSTRUMENTATION_KEY`
- [ ] Domain production của bot (để cập nhật `validDomains` trong manifest, hiện đang là ngrok)

### Cần AIQuinta team xác nhận
- [ ] Có thể AIQ trả flag cấu trúc (JSON `{ "escalate": true }`) thay vì keyword text không?
- [ ] AIQ có expose confidence score không?
- [ ] Tài liệu API chính thức (rate limit, timeout, error codes)
