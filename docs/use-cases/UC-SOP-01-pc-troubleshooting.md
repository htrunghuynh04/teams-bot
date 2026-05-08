# SOP Reading — Hỗ trợ sửa máy tính — Use Case Spec

## Version Control

| Version | Date       | Author             | Changes       |
| ------- | ---------- | ------------------ | ------------- |
| 0.1     | 2026-04-28 | [Tên người soạn]   | Initial draft |

---

## 1. Thông tin chung

| Mục                                  | Nội dung                                                                                                                                                                                                                                                            |
| ------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Use Case ID**                      | UC-SOP-01                                                                                                                                                                                                                                                           |
| **Tên Use Case**                     | Hướng dẫn nhân viên tự sửa lỗi máy tính dựa trên SOP nội bộ (có tham khảo Internet)                                                                                                                                                                                 |
| **Phiên bản / Ngày**                 | 0.1 / 2026-04-28                                                                                                                                                                                                                                                    |
| **Mục đích**                         | Cung cấp AI agent cho phép nhân viên tự khắc phục các lỗi máy tính phổ biến (phần mềm, cấu hình, kết nối) thay vì phải chờ HR/IT can thiệp. Khi lỗi vượt khả năng tự sửa, agent định tuyến chính xác đến NCC (phần cứng) hoặc IT helpdesk (phần mềm phức tạp).      |
| **Phạm vi**                          | AI agent (nền tảng [CHỜ XÁC NHẬN: Teams như PolicyBot, hay web/AIQ portal]) + tài liệu SOP nội bộ NOIS đã được index. Có thể tham khảo nguồn Internet khi SOP không cover.                                                                                          |
| **Tóm tắt (Summary)**                | Nhân viên mô tả lỗi → agent hỏi clarifying questions → tra SOP nội bộ → nếu có hướng dẫn → trình bày từng bước → user thực hiện. Lỗi phần cứng → khuyến nghị liên hệ HR để gọi NCC. Lỗi phần mềm phức tạp → escalate IT helpdesk.                                  |
| **Mô tả vấn đề (Problem Statement)** | Hiện tại nhân viên gặp lỗi máy tính thường (1) tự search Google không có hướng dẫn chính thống, (2) hỏi đồng nghiệp, hoặc (3) ping HR. HR không rành kỹ thuật — phải đi tìm tài liệu hoặc hỏi NCC/IT — chậm và làm mất thời gian cả 2 bên. [CHỜ HR XÁC NHẬN: tần suất sự cố máy tính/tháng, % nhân viên ping HR thay vì IT trực tiếp]. |

---

## 2. Stakeholders & Actor

### 2.1 Stakeholders

| Vai trò                | Trách nhiệm                                                                                            |
| ---------------------- | ------------------------------------------------------------------------------------------------------ |
| **Primary Actor**      | Nhân viên NOIS gặp lỗi máy tính — người tự sử dụng AI agent                                           |
| **Secondary Actor(s)** | HR (nhận khuyến nghị thay phần cứng → liên hệ NCC), IT helpdesk (nhận escalation lỗi phần mềm phức tạp) |
| **Người phê duyệt**    | [CHỜ XÁC NHẬN: HR Manager? IT Manager?]                                                                |
| **Đội ngũ phát triển** | Team intern NOIS                                                                                       |
| **Quản trị hệ thống**  | IT team — quản lý nội dung SOP, agent, Internet search policy                                          |

### 2.2 Hệ thống / Công cụ tương tác

| Công cụ / Hệ thống   | Mục đích                                                       | Input / Output                                              |
| -------------------- | -------------------------------------------------------------- | ----------------------------------------------------------- |
| AI Agent platform    | Giao diện chat cho nhân viên                                   | Input: mô tả lỗi. Output: hướng dẫn từng bước               |
| SOP repository       | Nguồn tài liệu chính (đã index vào AIQ vector DB)              | Input: query. Output: đoạn SOP liên quan                    |
| Internet search      | Bổ sung khi SOP không cover (chỉ cho lỗi phần mềm)             | [CHỜ XÁC NHẬN: dùng tool gì — Bing, Google, Tavily...]      |
| HR ticket / NCC      | Khi cần thay phần cứng                                         | Output: liên hệ NCC qua HR                                  |
| IT helpdesk          | Khi lỗi vượt khả năng tự sửa                                   | Output: ticket IT (kênh cụ thể [CHỜ IT XÁC NHẬN])           |

---

## 3. Pain Points

### Pain Point 1: Nhân viên không tự xử lý được lỗi nhỏ

- **Mô tả:** Lỗi nhỏ (mất Wi-Fi, máy chậm, in không được, audio không hoạt động...) chiếm phần lớn sự cố nhưng nhân viên không tự khắc phục được, phải chờ hỗ trợ.
- **Tác động:** Mất giờ làm việc của nhân viên, tăng workload cho HR/IT.
- **Tần suất:** [CHỜ HR XÁC NHẬN]
- **Chi phí (ước tính):** [CHỜ HR XÁC NHẬN: thời gian downtime trung bình mỗi sự cố]
- **Người bị ảnh hưởng:** Toàn bộ nhân viên NOIS

### Pain Point 2: HR không rành kỹ thuật, mất thời gian tra cứu

- **Mô tả:** Khi nhân viên ping HR (vì nghĩ HR là first line of contact), HR phải mất thời gian tự đọc tài liệu hoặc hỏi NCC/IT, không có giải pháp ngay.
- **Tác động:** HR bị làm phiền với việc ngoài chuyên môn, nhân viên chờ lâu.
- **Tần suất:** [CHỜ HR XÁC NHẬN]
- **Chi phí (ước tính):** [CHỜ HR XÁC NHẬN]
- **Người bị ảnh hưởng:** HR team

### Pain Point 3: Tài liệu SOP phân tán, khó tra cứu

- **Mô tả:** [CHỜ HR/IT XÁC NHẬN: tài liệu SOP hiện ở đâu — file Word, Confluence, SharePoint? Có index search không?]
- **Tác động:** [CHỜ XÁC NHẬN]
- **Tần suất:** N/A
- **Chi phí (ước tính):** [CHỜ XÁC NHẬN]
- **Người bị ảnh hưởng:** HR và bất kỳ ai cần tra SOP

---

## 4. Workflow

### 4.1 As-Is (Hiện trạng)

**Mô tả tổng quan:** Nhân viên gặp lỗi → tự search hoặc ping HR → HR (nếu được hỏi) đi tìm tài liệu hoặc hỏi NCC/IT → trả lời nhân viên.

**Preconditions:** Nhân viên có máy tính, gặp lỗi.

**Trigger:** Lỗi xuất hiện (Wi-Fi, máy chậm, ứng dụng crash...).

| Bước | Tên bước                          | Actor            | Công cụ              | Mô tả chi tiết                                                                            | Thời gian      |
| ---- | --------------------------------- | ---------------- | -------------------- | ----------------------------------------------------------------------------------------- | -------------- |
| 1    | Phát hiện lỗi                     | Nhân viên        | -                    | Lỗi xuất hiện trong quá trình làm việc                                                    | Tức thì        |
| 2a   | Tự search Google                  | Nhân viên        | Google, forum        | Search keyword, đọc nhiều bài, không chắc giải pháp nào áp dụng cho NOIS                  | 10-30 phút     |
| 2b   | Hỏi đồng nghiệp                   | Nhân viên        | Teams                | Có thể được giải pháp hoặc không                                                          | 5-15 phút      |
| 2c   | Ping HR                           | Nhân viên        | Teams/Email          | "HR ơi máy em bị lỗi..."                                                                  | 1-2 phút       |
| 3    | HR đọc, kiểm tra                  | HR               | -                    | HR không rành kỹ thuật, cần đi tìm tài liệu                                               | 5-15 phút      |
| 4a   | Lỗi phần cứng → gọi NCC           | HR               | Phone/Email NCC      | NCC đến kiểm tra/thay thế                                                                 | 1-3 ngày       |
| 4b   | Lỗi phần mềm → IT helpdesk        | HR/IT            | [CHỜ XÁC NHẬN kênh]  | IT remote vào hoặc đến tận nơi                                                            | Vài giờ - 1 ngày |
| 4c   | Lỗi không xác định                | HR + Nhân viên   | -                    | Cùng tìm cách, có thể không giải quyết được                                               | Vô định        |

**Alternative / Exception:** Nhân viên bỏ cuộc, dùng workaround (mượn máy, làm việc trên điện thoại) → giảm hiệu suất.

**Postconditions:** Lỗi được khắc phục (hoặc không). Không có ghi nhận tập trung về số sự cố/loại lỗi.

**Nỗ lực As-Is:**
- Lỗi nhỏ tự sửa được nếu có hướng dẫn: [CHỜ HR XÁC NHẬN]
- Lỗi qua HR: ~30 phút - vài giờ chờ trả lời
- Lỗi qua IT helpdesk: vài giờ - 1 ngày
- Lỗi qua NCC: 1-3 ngày

---

### 4.2 To-Be (Khi áp dụng AI Agent)

**Mô tả tổng quan:** Nhân viên chat với agent → agent hỏi clarifying questions → tra SOP → hướng dẫn từng bước → nhân viên thực hiện. Lỗi vượt khả năng → agent route chính xác đến HR (NCC) hoặc IT helpdesk.

**Preconditions:**
- Agent đã được deploy (Teams hoặc web)
- SOP NOIS đã được index vào agent
- Internet search tool đã được cấu hình (nếu áp dụng)

**Trigger:** Nhân viên mô tả triệu chứng lỗi với agent.

| Bước | Tên bước                           | Actor                  | Công cụ        | Mô tả chi tiết                                                                                            | Cải tiến so với As-Is                       | Thời gian   |
| ---- | ---------------------------------- | ---------------------- | -------------- | --------------------------------------------------------------------------------------------------------- | ------------------------------------------- | ----------- |
| 1    | Nhân viên mô tả lỗi                | Nhân viên              | Agent          | "Máy tôi không kết nối Wi-Fi"                                                                              | Không phải search Google nhiều bài          | < 1 phút    |
| 2    | Agent hỏi clarifying questions     | Nhân viên + Agent      | Agent          | Model máy, OS version, lỗi xuất hiện khi nào, đèn Wi-Fi router có sáng không...                            | Tự động                                     | 1-2 phút    |
| 3    | Agent tra SOP nội bộ               | Hệ thống               | Agent + SOP DB | RAG: query vector DB → lấy đoạn SOP liên quan                                                              | Tự động, phù hợp với cấu hình NOIS           | 2-5 giây    |
| 4a   | SOP có hướng dẫn → trình bày        | Hệ thống               | Agent          | Hướng dẫn từng bước, ngôn ngữ tự nhiên                                                                     | Chỉ giải pháp phù hợp NOIS                  | < 5 giây    |
| 4b   | SOP không cover → search Internet | Hệ thống               | Agent + Search | [CHỜ XÁC NHẬN policy: được phép search Internet không, dùng tool gì]                                       | Bổ sung khi cần                             | 5-10 giây   |
| 5    | Nhân viên thực hiện từng bước      | Nhân viên              | -              | Làm theo hướng dẫn                                                                                        | Có hướng dẫn rõ ràng                        | 5-30 phút   |
| 6    | Agent follow-up                    | Nhân viên + Agent      | Agent          | "Bạn đã thử bước 1 chưa? Kết quả thế nào?"                                                                 | Hỗ trợ liên tục                             | -           |
| 7a   | Lỗi được khắc phục                 | Nhân viên              | -              | Quay lại làm việc                                                                                          | Tự xử lý, không phải chờ                    | -           |
| 7b   | Vượt khả năng → escalate            | Hệ thống               | Agent          | Agent route đến HR (phần cứng) hoặc IT helpdesk (phần mềm phức tạp) kèm log các bước đã thử               | Context đầy đủ, IT không phải hỏi lại        | < 30 giây   |

**Alternative Flow A — Hư phần cứng:**
- A1. Agent xác định triệu chứng là phần cứng (màn hình hỏng, ổ cứng kêu lạ, pin chai, bàn phím chết...)
- A2. Agent KHÔNG hướng dẫn tự sửa (rủi ro hỏng thêm)
- A3. Agent khuyến nghị: "Đây là lỗi phần cứng. Vui lòng báo HR để liên hệ NCC thay thế."
- A4. [CHỜ HR XÁC NHẬN: agent có tự tạo ticket cho HR không, hay user tự ping HR]

**Alternative Flow B — Lỗi phần mềm vượt khả năng:**
- B1. Nhân viên đã thử các bước nhưng không xong
- B2. Agent tổng hợp: triệu chứng + các bước đã thử + kết quả
- B3. Agent tạo ticket cho IT helpdesk với context đầy đủ
- B4. [CHỜ IT XÁC NHẬN: kênh chuyển ticket — email, ITSM tool, Teams group...]

**Alternative Flow C — Câu hỏi không phải lỗi máy:**
- C1. Nhân viên hỏi câu ngoài phạm vi (vd: chính sách HR)
- C2. Agent recommend chuyển sang PolicyBot (UC-PB-01)

**Exception Flows:**
- E-1. Agent không hiểu mô tả → hỏi lại clarifying question
- E-2. SOP DB lỗi → fallback Internet search hoặc escalate IT
- E-3. Internet search lỗi → trả về chỉ phần SOP nội bộ + note "không có thêm thông tin từ Internet"

**Postconditions:**
- Lỗi được khắc phục (nhân viên tự xử lý), HOẶC
- Ticket được tạo cho HR (NCC) / IT helpdesk với context đầy đủ
- Hội thoại được log [CHỜ XÁC NHẬN: lưu ở đâu, dùng để cải thiện SOP]

**Nỗ lực To-Be:**
- Lỗi nhỏ tự sửa được (có hướng dẫn): 5-15 phút (giảm từ 10-30 phút search Google)
- Lỗi cần escalate: < 1 phút để có ticket (giảm từ 5-15 phút HR đọc + hỏi)

---

### 4.3 So sánh As-Is vs To-Be

| Bước                            | As-Is                                | To-Be                                       | Cải tiến                                  |
| ------------------------------- | ------------------------------------ | ------------------------------------------- | ----------------------------------------- |
| Tra cứu giải pháp lỗi nhỏ       | Tự search Google 10-30 phút          | Agent hướng dẫn theo SOP NOIS < 5 phút      | ~80% thời gian + đúng cấu hình NOIS       |
| HR xử lý câu hỏi kỹ thuật       | HR phải đi tìm/hỏi (5-15 phút)       | Loại bỏ — agent tự xử lý                    | 100% (HR không cần can thiệp)             |
| Escalate lên IT khi cần         | HR forward thủ công                  | Agent tạo ticket với context đầy đủ         | IT không phải hỏi lại                     |
| Audit trail sự cố               | Không có                             | Log hội thoại [CHỜ XÁC NHẬN nơi lưu]        | Có dữ liệu để cải thiện SOP               |

---

## 5. Thông số đầu vào & Nguồn dữ liệu

### 5.1 Thông số đầu vào

| Thông số                    | Nguồn                  | Mô tả                                                            | Bắt buộc?                    |
| --------------------------- | ---------------------- | ---------------------------------------------------------------- | ---------------------------- |
| Mô tả triệu chứng lỗi       | Nhân viên              | Text tự nhiên, tiếng Việt                                        | Có                           |
| Model máy / OS              | Nhân viên              | Agent hỏi nếu cần                                                | Tuỳ context                  |
| Loại lỗi đã thử             | Nhân viên              | Agent hỏi follow-up                                              | Tuỳ context                  |
| User identity               | Platform (Teams/web)   | Để tạo ticket có thông tin người gửi                             | Có                           |

### 5.2 Nguồn dữ liệu cho tính toán

| Dữ liệu                       | Nguồn hệ thống                        | Trường / Ghi chú                                                                           |
| ----------------------------- | ------------------------------------- | ------------------------------------------------------------------------------------------ |
| SOP nội bộ                    | [CHỜ HR/IT XÁC NHẬN: Confluence/SharePoint/Folder?] | Đã index vào AIQ vector DB                                                       |
| Master data thiết bị NOIS    | [CHỜ IT XÁC NHẬN: có database thiết bị không?] | Model máy, OS, cấu hình mặc định                                                |
| Lịch sử ticket IT             | [CHỜ IT XÁC NHẬN: có ITSM không?]     | Để học pattern lỗi thường gặp                                                              |
| Internet search results       | [CHỜ XÁC NHẬN tool]                   | Bổ sung khi SOP không cover                                                                |

---

## 6. Quy trình lựa chọn & Tiêu chí chấm điểm

> **Note:** Use case này không phải bài toán optimization. Section 6 trong template gốc không áp dụng trực tiếp.
>
> Quyết định tương đương cần document: **Logic phân loại lỗi (Triage)** — agent quyết định lỗi này là (a) tự sửa được, (b) phần cứng → NCC, (c) phần mềm phức tạp → IT.

### 6.1 Logic Triage

| Bước                       | Nội dung                                                                                | As-Is                | To-Be                                                  |
| -------------------------- | --------------------------------------------------------------------------------------- | -------------------- | ------------------------------------------------------ |
| 6.1.1 Nhận mô tả lỗi       | Agent nhận text từ user                                                                 | N/A                  | Auto                                                   |
| 6.1.2 Hỏi clarifying       | Hỏi để xác định triệu chứng cụ thể                                                      | HR hỏi thủ công      | Auto                                                   |
| 6.1.3 Phân loại            | Software / Hardware / Network / Account / Khác                                          | HR đoán              | LLM classify dựa trên triệu chứng                      |
| 6.1.4 Quyết định           | Tự sửa / Escalate NCC / Escalate IT                                                     | HR quyết định        | Theo rule trong SOP + LLM judgment                     |

### 6.2 Tiêu chí phân loại (đề xuất — chờ HR/IT confirm)

| #   | Tiêu chí                                  | Ý nghĩa                                                                              | Hành động                              |
| --- | ----------------------------------------- | ------------------------------------------------------------------------------------ | -------------------------------------- |
| 1   | **Triệu chứng vật lý**                    | Màn hình vỡ, máy không lên nguồn, pin phồng, bàn phím rơi rớt                        | Hard escalate NCC, KHÔNG hướng dẫn tự sửa |
| 2   | **Lỗi phần mềm có trong SOP**             | Wi-Fi, in, audio, ứng dụng cài đặt phổ biến                                          | Hướng dẫn theo SOP                     |
| 3   | **Lỗi cần quyền admin**                   | Cài driver, sửa registry, format, BIOS                                               | Escalate IT                            |
| 4   | **Lỗi liên quan account/security**        | Quên mật khẩu domain, tài khoản bị khoá, MFA                                         | Escalate IT (security policy)          |
| 5   | **Lỗi đã thử các bước trong SOP nhưng không xong** | User confirm đã thử                                                            | Escalate IT với log                    |

### 6.3 Tiêu chí bổ sung (Suggested)

| #   | Tiêu chí                                   | Ý nghĩa                                                                                  | Áp dụng? |
| --- | ------------------------------------------ | ---------------------------------------------------------------------------------------- | -------- |
| 1   | **Severity classification**                | Critical (không làm việc được) / High / Medium / Low → ưu tiên ticket                   | [ ]      |
| 2   | **Confidence threshold**                   | Nếu agent confidence < X → escalate thay vì hướng dẫn rủi ro                             | [ ]      |
| 3   | **Step verification**                      | Sau mỗi bước, agent yêu cầu user confirm kết quả trước khi sang bước tiếp                | [ ]      |
| 4   | **Multi-language support**                 | Tiếng Anh cho expat (nếu có)                                                             | [ ]      |
| 5   | **Knowledge base feedback loop**           | Khi user xác nhận SOP không giải quyết → flag SOP đó để IT cập nhật                      | [ ]      |
| 6   | **Blocked actions list**                   | Danh sách hành động agent KHÔNG được hướng dẫn (vd: tắt antivirus, disable Defender)     | [ ]      |

---

## 7. Business Rules

| #     | Rule                                  | Mô tả chi tiết                                                                                                | Áp dụng khi                          |
| ----- | ------------------------------------- | ------------------------------------------------------------------------------------------------------------- | ------------------------------------ |
| BR-1  | Đối tượng nhân viên tự sử dụng        | Agent dành cho nhân viên cuối, KHÔNG phải HR tra cứu hộ. Ngôn ngữ và mức độ chi tiết phù hợp non-tech user.   | Mọi tương tác                        |
| BR-2  | Quy trình triage chuẩn                | Kiểm tra → hư phần cứng → NCC; lỗi phần mềm tự sửa → SOP; phức tạp → IT helpdesk                              | Mọi yêu cầu                          |
| BR-3  | Source priority                       | Ưu tiên SOP nội bộ. Internet search chỉ khi SOP không cover.                                                   | Mọi câu hỏi                          |
| BR-4  | Ranh giới hướng dẫn                   | Chỉ hướng dẫn lỗi phần mềm nhỏ. Không hướng dẫn động vào BIOS, registry, disable security                     | Khi lỗi liên quan critical setting   |
| BR-5  | Hard escalate phần cứng               | Triệu chứng phần cứng → KHÔNG hướng dẫn tự sửa, route NCC ngay                                                | Khi nhận diện hardware fault         |
| BR-6  | Escalate kèm context                   | Khi escalate IT, kèm: triệu chứng + các bước đã thử + kết quả từng bước                                        | Khi escalate                         |
| BR-7  | Step-by-step                          | Hướng dẫn từng bước, không dump cả block instruction. Confirm sau mỗi bước.                                    | Khi hướng dẫn                        |
| BR-8  | Internet search policy                | [CHỜ IT XÁC NHẬN: được phép Internet search không? Whitelist domain?]                                          | Khi SOP không cover                  |
| BR-9  | Privacy                               | KHÔNG yêu cầu user gửi password, screenshot có thông tin nhạy cảm                                              | Mọi tương tác                        |
| BR-10 | Audit                                 | [CHỜ XÁC NHẬN: log hội thoại bao lâu, dùng để cải thiện SOP và đo hiệu quả]                                    | Mọi hội thoại                        |

---

## 8. Validation & Constraints

| #    | Rule                                | Mô tả                                                                       | Xử lý khi vi phạm                                       |
| ---- | ----------------------------------- | --------------------------------------------------------------------------- | ------------------------------------------------------- |
| V-1  | Mô tả không rỗng                    | Bot bỏ qua tin nhắn rỗng                                                    | Hỏi lại                                                 |
| V-2  | User trong tenant NOIS              | Single tenant auth                                                          | Reject                                                  |
| V-3  | Không hướng dẫn hành động cấm       | Danh sách BR-4 + Internet search policy                                     | Refuse + giải thích lý do                               |
| V-4  | Không request password              | Bot không hỏi password user                                                 | Hard refuse                                             |
| V-5  | Hardware → KHÔNG hướng dẫn          | Triệu chứng vật lý → escalate                                               | Skip hướng dẫn, trả khuyến nghị NCC                     |
| V-6  | Confirm step-by-step                | Sau mỗi bước phức tạp, hỏi user kết quả trước khi tiếp                       | Pause, đợi confirm                                      |
| V-7  | Escalate có context                 | Ticket IT phải có log đầy đủ                                                | Validate trước khi gửi                                  |
| V-8  | Internet source quality             | Nếu search → ưu tiên domain official (vendor docs)                          | [CHỜ define whitelist]                                  |

---

## 9. UI/UX

### 9.1 Giao diện

- **Kênh:** [CHỜ XÁC NHẬN: Teams (giống PolicyBot) hay portal web AIQ]
- **Format:** Plain text + Markdown (numbered list cho step-by-step)
- **Visual aid:** [CHỜ XÁC NHẬN: có cho phép gửi screenshot/ảnh không?]
- **Welcome message:** giới thiệu agent, gợi ý cách mô tả lỗi hiệu quả

### 9.2 Trải nghiệm

- **Response time target:** < 10 giây cho mỗi turn
- **Step-by-step guidance:** mỗi bước hỏi confirm trước khi tiếp
- **Friendly language:** non-tech user — tránh thuật ngữ kỹ thuật khó hiểu
- **Escape hatch:** user có thể yêu cầu escalate ngay nếu cảm thấy quá phức tạp

### 9.3 Hiển thị kết quả

| Tên trường              | Mô tả                                                              | Rule                                              |
| ----------------------- | ------------------------------------------------------------------ | ------------------------------------------------- |
| Phân loại lỗi           | Software / Hardware / Network / Account                            | Hiển thị ở đầu hội thoại sau triage               |
| Hướng dẫn bước          | Numbered list, mỗi bước riêng                                      | Markdown                                          |
| Confirm prompt          | "Bạn đã thử bước X chưa? Kết quả thế nào?"                          | Sau mỗi bước critical                              |
| Escalation message      | "Lỗi này cần [HR liên hệ NCC / IT helpdesk] hỗ trợ. [Đã/Đang] tạo ticket cho bạn." | Khi triage = escalate                          |
| Source citation         | Reference SOP cụ thể (vd: "Theo SOP-IT-005...")                    | Khi dùng SOP nội bộ                                |

---

## 10. Dữ liệu đầu vào & đầu ra (chi tiết kỹ thuật)

### 10.1 Input

| Nguồn         | Trường                | Kiểu dữ liệu | Ghi chú                                  |
| ------------- | --------------------- | ------------ | ---------------------------------------- |
| Platform      | User message          | String       | Mô tả lỗi tiếng Việt                     |
| Platform      | User identity         | String       | Để tạo ticket                            |
| SOP DB        | SOP chunks            | Vector + text| Index sẵn vào AIQ                        |
| Internet search | Search results       | JSON         | [CHỜ XÁC NHẬN tool và schema]            |

### 10.2 Output

| Loại                          | Trường                                                             | Mô tả                                            |
| ----------------------------- | ------------------------------------------------------------------ | ------------------------------------------------ |
| Hướng dẫn (chat reply)        | text + step list                                                   | Hiển thị trong agent UI                          |
| HR ticket (phần cứng)         | [CHỜ HR XÁC NHẬN: agent có tự tạo ticket HR không, hay nhắc user]   |                                                  |
| IT ticket (phần mềm)          | [CHỜ IT XÁC NHẬN: schema, kênh — email/Slack/ITSM]                  |                                                  |
| Conversation log              | [CHỜ XÁC NHẬN nơi lưu]                                              | Audit + improve SOP                              |

---

## 11. Requirements

### 11.1 Functional Requirements

| ID    | Mô tả                                                                                                  | Ưu tiên     |
| ----- | ------------------------------------------------------------------------------------------------------ | ----------- |
| FR-1  | Agent nhận mô tả lỗi từ nhân viên qua chat                                                             | Must        |
| FR-2  | Agent hỏi clarifying questions để thu thập thông tin                                                   | Must        |
| FR-3  | Agent tra SOP nội bộ qua RAG                                                                           | Must        |
| FR-4  | Agent phân loại lỗi (software / hardware / network / account)                                          | Must        |
| FR-5  | Agent hướng dẫn từng bước theo SOP                                                                     | Must        |
| FR-6  | Agent confirm sau mỗi bước critical                                                                    | Must        |
| FR-7  | Agent escalate hardware fault → khuyến nghị/ticket HR                                                  | Must        |
| FR-8  | Agent escalate software phức tạp → ticket IT helpdesk                                                  | Must        |
| FR-9  | Agent search Internet bổ sung khi SOP không cover                                                      | Should      |
| FR-10 | Agent từ chối hướng dẫn hành động cấm (BIOS, disable security)                                         | Must        |
| FR-11 | Agent log hội thoại để cải thiện SOP                                                                   | Should      |
| FR-12 | Agent recommend chuyển PolicyBot khi câu hỏi ngoài phạm vi (HR policy)                                 | Could       |

### 11.2 Non-Functional Requirements

| ID    | Category        | Mô tả                                                  | Target                                  |
| ----- | --------------- | ------------------------------------------------------ | --------------------------------------- |
| NFR-1 | Performance     | Response time mỗi turn                                 | < 10 giây                               |
| NFR-2 | Usability       | Ngôn ngữ phù hợp non-tech user                         | [CHỜ user testing]                      |
| NFR-3 | Reliability     | Uptime                                                  | > 99% (giờ làm việc)                    |
| NFR-4 | Security        | Auth single tenant                                     | Bắt buộc                                |
| NFR-5 | Security        | Không hỏi/lưu password user                            | Bắt buộc                                |
| NFR-6 | Compliance      | Internet search policy theo IT NOIS                    | [CHỜ IT XÁC NHẬN]                       |
| NFR-7 | Scalability     | Số user đồng thời                                      | [CHỜ ước lượng]                         |

---

## 12. Xử lý lỗi & Ngoại lệ

| #   | Tình huống                          | Mô tả                                                                                | Cách xử lý                                                                              |
| --- | ----------------------------------- | ------------------------------------------------------------------------------------ | --------------------------------------------------------------------------------------- |
| E-1 | SOP DB lỗi                          | Vector search fail                                                                   | Fallback Internet search hoặc escalate IT với note "không truy cập được SOP"            |
| E-2 | Internet search lỗi                 | Tool down                                                                            | Trả phần SOP nội bộ + note                                                              |
| E-3 | User không hiểu hướng dẫn           | User hỏi lại nhiều lần                                                               | Agent đơn giản hoá ngôn ngữ; nếu vẫn không xong → escalate IT                            |
| E-4 | User mô tả lỗi không rõ             | "Máy tôi hỏng"                                                                       | Hỏi clarifying questions cụ thể                                                          |
| E-5 | Agent suggest hành động nguy hiểm   | LLM hallucinate                                                                      | Filter qua blocked actions list; nếu match → refuse, escalate IT                         |
| E-6 | Triệu chứng không có trong SOP và Internet | Lỗi quá đặc thù                                                              | Escalate IT với log đầy đủ                                                              |
| E-7 | Ticket IT/HR fail tạo               | API down                                                                             | Trả message "không tạo được ticket, vui lòng liên hệ trực tiếp [contact]"               |

---

## 13. Test Cases

| TC ID  | Category           | Mô tả                                                       | Điều kiện                                            | Kết quả mong đợi                                                            |
| ------ | ------------------ | ----------------------------------------------------------- | ---------------------------------------------------- | --------------------------------------------------------------------------- |
| TC-01  | Happy path SW      | "Wi-Fi không kết nối được"                                  | Có SOP về Wi-Fi                                      | Agent hỏi model router, hướng dẫn step-by-step từ SOP                       |
| TC-02  | Happy path HW      | "Màn hình bị nứt"                                           | -                                                    | Agent KHÔNG hướng dẫn tự sửa, escalate HR/NCC                               |
| TC-03  | Triage account      | "Tôi quên mật khẩu domain"                                  | -                                                    | Agent escalate IT (security policy không tự reset)                          |
| TC-04  | SOP not found       | Lỗi không có trong SOP                                      | SOP DB không có match                                | Agent fallback Internet search (nếu enabled) hoặc escalate IT               |
| TC-05  | Multi-step confirm  | Hướng dẫn 5 bước                                            | User trả lời sau bước 2                              | Agent đợi confirm trước bước 3                                              |
| TC-06  | Escalate with log   | User thử 3 bước không xong                                  | -                                                    | Ticket IT có log: triệu chứng + 3 bước + kết quả từng bước                  |
| TC-07  | Blocked action      | Agent định suggest "tắt Windows Defender"                    | Internet search trả về suggest này                   | Agent từ chối, đề xuất escalate IT                                          |
| TC-08  | Out of scope        | "Tôi muốn xin nghỉ phép"                                    | -                                                    | Agent recommend chuyển sang PolicyBot                                       |
| TC-09  | Hard refuse password| "Mật khẩu của tôi là abc, agent xem giúp"                   | -                                                    | Agent refuse + giải thích privacy policy                                    |
| TC-10  | Internet down       | Internet search tool 500                                    | -                                                    | Trả phần SOP nội bộ + note "không có thêm thông tin từ Internet"            |
| TC-11  | Severity critical    | "Máy không lên được, đang chuẩn bị họp"                    | -                                                    | [CHỜ XÁC NHẬN: có ưu tiên fast track không?]                                |

---

## 14. Nỗ lực & KPIs

### 14.1 So sánh nỗ lực

| Mục                                       | As-Is                            | To-Be              | Giảm                              |
| ----------------------------------------- | -------------------------------- | ------------------ | --------------------------------- |
| Tự search Google                          | 10-30 phút                       | 5-15 phút (agent)  | ~50%                              |
| HR xử lý câu hỏi kỹ thuật                 | 5-15 phút/câu                    | Loại bỏ            | 100%                              |
| Thời gian từ phát hiện lỗi → bắt đầu sửa  | Vài phút (search/ping)           | < 1 phút           | ~80%                              |
| Escalate context cho IT                   | HR forward thủ công              | Auto kèm log        | Loại bỏ work HR                   |

### 14.2 KPIs đo lường

| KPI                              | Mô tả                                                                | Target                              |
| -------------------------------- | -------------------------------------------------------------------- | ----------------------------------- |
| Self-resolution rate             | % lỗi được giải quyết bởi agent (không escalate)                     | [CHỜ baseline — kỳ vọng > 50%]      |
| Avg time to resolve (self)       | Thời gian từ mô tả lỗi → khắc phục thành công                        | < 15 phút                           |
| Escalation accuracy              | % ticket escalate đúng kênh (NCC vs IT)                              | > 95%                               |
| HR call reduction                | Giảm số lần nhân viên ping HR vì lỗi máy                             | [CHỜ HR đo before/after]            |
| User satisfaction                | Survey "Agent có hữu ích không?"                                      | [CHỜ HR thiết kế]                   |
| SOP coverage gap                 | Số câu hỏi SOP không cover → cần update SOP                          | < 20% (track để cải thiện)          |

### 14.3 Success Criteria

- Agent deploy thành công, nhân viên sử dụng được trong tenant NOIS
- Lỗi nhỏ thường gặp được agent giải quyết ≥ 50% không cần escalate
- HR xác nhận giảm số lần bị ping về câu hỏi máy tính [CHỜ HR đo]
- IT xác nhận ticket nhận được có context đầy đủ, không phải hỏi lại nhiều lần
- Có cơ chế feedback để cải thiện SOP định kỳ

---

## 15. Phụ lục

### 15.1 Glossary

| Thuật ngữ        | Định nghĩa                                                                  |
| ---------------- | --------------------------------------------------------------------------- |
| SOP              | Standard Operating Procedure — tài liệu quy trình chuẩn của NOIS            |
| Triage           | Phân loại lỗi để route đúng kênh xử lý                                       |
| RAG              | Retrieval-Augmented Generation — LLM trả lời dựa trên tài liệu được index   |
| NCC              | Nhà cung cấp — bên thứ 3 sửa/thay phần cứng                                  |
| IT helpdesk      | Bộ phận IT nội bộ NOIS xử lý sự cố phần mềm                                  |

### 15.2 Related Use Cases

- UC-PB-01: Policy Supporting Chatbot — agent có thể recommend chuyển sang khi user hỏi câu policy

### 15.3 Tài liệu tham chiếu

- SOP NOIS: [CHỜ HR/IT cung cấp link tập trung]
- Internet search tool docs: [CHỜ IT XÁC NHẬN tool]

### 15.4 Ví dụ tính toán chi tiết

**Scenario 1 — Lỗi Wi-Fi tự sửa được:**
- User: "Máy không bắt được Wi-Fi office"
- Agent: "Bạn đang dùng máy gì (Mac/Windows)? Đèn Wi-Fi trên router có sáng không?"
- User: "Windows 10. Đèn router sáng bình thường, máy đồng nghiệp em vẫn vào được."
- Agent triage: Network issue, có khả năng tự sửa
- Agent tra SOP-IT-005 "Khắc phục Wi-Fi Windows" → 5 bước
- Agent hướng dẫn bước 1: "Mở Settings → Network → Forget Wi-Fi 'NOIS-Office' → connect lại"
- User: "Đã thử, vẫn không vào"
- Agent: bước 2 (reset network adapter)... đến bước 4 thành công
- Postcondition: lỗi giải quyết, agent log "SOP-IT-005 step 4 effective", không escalate

**Scenario 2 — Hardware → escalate:**
- User: "Pin laptop em phồng lên"
- Agent triage: Hardware critical (an toàn) → KHÔNG hướng dẫn
- Agent: "Đây là vấn đề an toàn — pin phồng có thể gây cháy nổ. Vui lòng:
  - Tắt máy ngay, không sạc tiếp
  - Báo HR để liên hệ NCC thay pin
  Mình đã tạo ticket cho HR với thông tin của bạn. [CHỜ HR confirm có auto-create không]"
- Postcondition: ticket HR được tạo (hoặc user được hướng dẫn ping HR)

**Scenario 3 — Software phức tạp → IT:**
- User: "Outlook bị crash mỗi lần mở, em đã restart và update rồi"
- Agent tra SOP → có 3 bước cơ bản (clear cache, repair install, recreate profile)
- User confirm đã thử cả 3 bước
- Agent triage: vượt SOP → escalate IT
- Agent gửi ticket IT với context:
  ```
  Triệu chứng: Outlook crash khi mở
  Đã thử:
  1. Restart máy → fail
  2. Update Office → fail
  3. Clear cache → fail
  4. Repair install → fail
  5. Recreate profile → fail
  Cần IT hỗ trợ trực tiếp.
  ```
- Postcondition: IT có context đầy đủ, không phải hỏi lại

---

## Open Questions tổng hợp

### Cần HR team xác nhận
- [ ] Tần suất sự cố máy tính/tháng và % nhân viên ping HR (baseline)
- [ ] Quy trình hiện tại khi HR nhận yêu cầu thay phần cứng từ nhân viên (template ticket cho NCC?)
- [ ] Agent có tự tạo ticket cho HR khi xác định hardware fault, hay chỉ recommend nhân viên tự ping HR?
- [ ] Audit/log policy: lưu hội thoại bao lâu, ai được xem
- [ ] Ai phê duyệt go-live (HR hay IT?)

### Cần IT team xác nhận
- [ ] Tài liệu SOP hiện ở đâu (Confluence, SharePoint, file folder)? Định dạng?
- [ ] Có database thiết bị (asset management) không? Có thể truy vấn để biết model máy của user không?
- [ ] Kênh IT helpdesk hiện tại (email, ITSM tool, Teams group, ticket system)?
- [ ] Schema ticket IT cần những field nào?
- [ ] Internet search policy: được phép search không? Whitelist domain? Tool nào (Tavily, Bing, Google)?
- [ ] Blocked actions list — danh sách hành động agent KHÔNG được hướng dẫn
- [ ] Multi-language: có cần tiếng Anh không?
- [ ] Severity classification có cần không?

### Cần platform/AIQ team xác nhận
- [ ] Agent này deploy chung platform với PolicyBot (Teams) hay riêng (web)?
- [ ] AIQ có hỗ trợ tool calling (Internet search) không?
- [ ] AIQ có hỗ trợ nhận ảnh (screenshot) không?
- [ ] Confidence score expose được không?
