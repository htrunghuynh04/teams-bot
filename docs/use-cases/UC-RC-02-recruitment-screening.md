# Recruitment Agent — Sàng lọc & đánh giá ứng viên — Use Case Spec

> **Status:** DRAFT — phần lớn nội dung **CHỜ HR cung cấp thông tin**. File này được tạo theo template để có khung làm việc; sau khi HR cung cấp đáp án các câu hỏi mở (xem Section "Open Questions"), spec sẽ được cập nhật v0.2.

## Version Control

| Version | Date       | Author             | Changes                                     |
| ------- | ---------- | ------------------ | ------------------------------------------- |
| 0.1     | 2026-04-28 | [Tên người soạn]   | Initial draft — khung template, chờ HR fill |

---

## 1. Thông tin chung

| Mục                                  | Nội dung                                                                                                                                                                                                                                                                            |
| ------------------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| **Use Case ID**                      | UC-RC-02                                                                                                                                                                                                                                                                            |
| **Tên Use Case**                     | Tự động đọc CV, đối chiếu JD và phân loại mức độ phù hợp của ứng viên                                                                                                                                                                                                              |
| **Phiên bản / Ngày**                 | 0.1 / 2026-04-28                                                                                                                                                                                                                                                                    |
| **Mục đích**                         | Khi ứng viên gửi CV qua email tuyển dụng, agent tự động đọc CV, đối chiếu với JD, đánh giá mức độ phù hợp và phân loại để HR review nhanh — giảm thời gian sàng lọc thủ công, tránh sót ứng viên tốt do quá tải email.                                                              |
| **Phạm vi**                          | AI agent xử lý email vào hộp tuyển dụng [CHỜ HR XÁC NHẬN: hộp mail nào — `tuyendung@nois.vn`?]. Phạm vi: parse CV (PDF/Word/text), extract thông tin, scoring vs JD, output báo cáo cho HR. KHÔNG bao gồm: tự động phỏng vấn, tự động phản hồi quyết định cuối cho ứng viên (HR quyết định). |
| **Tóm tắt (Summary)**                | Email vào hộp tuyển dụng → agent detect attachment CV → parse → match JD đang tuyển → score → phân loại (Phù hợp / Cần xem xét / Không phù hợp) → gửi HR báo cáo tổng hợp + [CHỜ XÁC NHẬN: update vào HRM/ATS hay chỉ email].                                                       |
| **Mô tả vấn đề (Problem Statement)** | [CHỜ HR XÁC NHẬN: hiện HR phải tự đọc từng CV, tốn thời gian, dễ sót ứng viên tốt khi quá tải. Tần suất CV/ngày, thời gian HR/CV, % CV không phù hợp phải loại bỏ ngay].                                                                                                            |

---

## 2. Stakeholders & Actor

### 2.1 Stakeholders

| Vai trò                | Trách nhiệm                                                                                            |
| ---------------------- | ------------------------------------------------------------------------------------------------------ |
| **Primary Actor**      | HR Recruiter — người nhận báo cáo phân loại và đưa quyết định cuối                                     |
| **Secondary Actor(s)** | Ứng viên (gửi CV qua email — gián tiếp qua hệ thống), Hiring Manager (cung cấp JD, review shortlist)   |
| **Người phê duyệt**    | [CHỜ XÁC NHẬN: HR Manager? Hiring Manager?]                                                            |
| **Đội ngũ phát triển** | Team intern NOIS                                                                                       |
| **Quản trị hệ thống**  | IT team — quản lý IMAP/Graph API access, ATS integration, GDPR compliance                              |

### 2.2 Hệ thống / Công cụ tương tác

| Công cụ / Hệ thống   | Mục đích                                          | Input / Output                                              |
| -------------------- | ------------------------------------------------- | ----------------------------------------------------------- |
| Email service        | Nhận CV qua email                                 | Input: email + attachment. Output: parsed CV data           |
| CV parser            | Extract structured data từ CV                     | Input: PDF/Word/text. Output: JSON (name, exp, skills...)   |
| AI Agent (LLM)       | Scoring CV vs JD                                  | Input: CV + JD. Output: score + reasoning                   |
| HRM / ATS            | [CHỜ HR XÁC NHẬN có ATS không]                    | Output: candidate profile + score                           |
| Notification         | Gửi báo cáo HR                                    | Output: email/Teams message                                  |
| Storage              | Lưu CV + metadata (GDPR-compliant)                | -                                                           |

---

## 3. Pain Points

### Pain Point 1: HR mất thời gian đọc CV thủ công

- **Mô tả:** [CHỜ HR XÁC NHẬN — ví dụ: "Mỗi vị trí nhận 50-200 CV, HR phải đọc từng cái, mất X giờ/ngày"]
- **Tác động:** HR không tập trung được vào phỏng vấn, công việc chuyên môn cao
- **Tần suất:** [CHỜ HR XÁC NHẬN]
- **Chi phí (ước tính):** [CHỜ HR XÁC NHẬN]
- **Người bị ảnh hưởng:** HR Recruiter

### Pain Point 2: Sót ứng viên tốt do quá tải

- **Mô tả:** Khi nhiều CV vào cùng lúc, HR có thể bỏ qua hoặc đánh giá vội ứng viên tốt
- **Tác động:** Mất ứng viên chất lượng, ảnh hưởng chất lượng tuyển dụng
- **Tần suất:** [CHỜ HR XÁC NHẬN]
- **Chi phí (ước tính):** [CHỜ HR XÁC NHẬN — chi phí re-tuyển nếu thiếu người tốt]
- **Người bị ảnh hưởng:** HR, Hiring Manager, công ty

### Pain Point 3: Đánh giá không nhất quán giữa các Recruiter

- **Mô tả:** Mỗi HR có tiêu chuẩn cảm tính khác nhau, dẫn đến shortlist không đồng nhất
- **Tác động:** Khó so sánh ứng viên nếu nhiều HR cùng tuyển 1 vị trí
- **Tần suất:** [CHỜ HR XÁC NHẬN]
- **Chi phí (ước tính):** [CHỜ HR XÁC NHẬN]
- **Người bị ảnh hưởng:** HR team, Hiring Manager

### Pain Point 4: Auto-reply ứng viên

- **Mô tả:** [CHỜ HR XÁC NHẬN: hiện có gửi auto-reply xác nhận đã nhận CV không? Nếu không thì ứng viên không biết tình trạng]
- **Tác động:** Trải nghiệm ứng viên kém, ảnh hưởng employer brand
- **Tần suất:** Mọi CV
- **Chi phí (ước tính):** [CHỜ HR XÁC NHẬN]
- **Người bị ảnh hưởng:** Ứng viên, employer brand

---

## 4. Workflow

### 4.1 As-Is (Hiện trạng)

**Mô tả tổng quan:** [CHỜ HR XÁC NHẬN — quy trình hiện tại khi nhận CV qua email]

**Preconditions:** Có vị trí tuyển dụng đang mở, ứng viên gửi CV qua email.

**Trigger:** Email vào hộp tuyển dụng.

| Bước | Tên bước                 | Actor      | Công cụ      | Mô tả chi tiết                                              | Thời gian      |
| ---- | ------------------------ | ---------- | ------------ | ----------------------------------------------------------- | -------------- |
| 1    | Email vào hộp            | (System)   | Email        | Ứng viên gửi CV                                              | -              |
| 2    | HR mở email              | HR         | Outlook/Gmail | Đọc subject, mở attachment                                  | 1-2 phút/CV    |
| 3    | Đọc CV                   | HR         | -            | Đọc qua CV, đánh giá kinh nghiệm, kỹ năng, học vấn          | 3-10 phút/CV   |
| 4    | Đối chiếu JD             | HR         | -            | Mental match với yêu cầu vị trí                              | -              |
| 5    | Quyết định               | HR         | -            | Phù hợp / Cần xem xét / Không phù hợp                       | -              |
| 6    | Lưu CV (nếu phù hợp)     | HR         | [CHỜ XÁC NHẬN: ATS / folder / Excel] | Lưu để follow-up               | 1-2 phút       |
| 7    | Phản hồi ứng viên        | HR         | Email        | [CHỜ XÁC NHẬN: có gửi auto-reply không, hay chỉ phản hồi shortlist] | -      |

**Câu hỏi gợi ý cho HR:**
- Hộp mail tuyển dụng hiện tại là gì? (`tuyendung@nois.vn`?)
- Ai mở email đầu tiên? Có Recruiter dedicated không?
- HR phân loại bằng gì — Excel, gắn label trong Outlook, hay tool khác?
- Có ATS (Applicant Tracking System) đang dùng không?
- Tiêu chí đánh giá ứng viên cho từng loại vị trí?
- Có gửi auto-reply xác nhận đã nhận CV không?
- Sau bao lâu HR phản hồi ứng viên (đậu/loại)?

**Alternative / Exception:**
- Email không có CV attachment → HR yêu cầu gửi lại
- CV format lạ (ảnh chụp, video) → HR khó đánh giá

**Postconditions:** HR có shortlist sơ bộ. CV được lưu/xoá theo policy [CHỜ XÁC NHẬN].

**Nỗ lực As-Is:**
- Thời gian/CV: 5-15 phút
- Số CV/ngày: [CHỜ HR XÁC NHẬN]
- Tổng thời gian sàng lọc/tuần: [CHỜ HR XÁC NHẬN]

---

### 4.2 To-Be (Khi áp dụng AI Agent)

**Mô tả tổng quan:** Agent monitor inbox tuyển dụng, tự động xử lý mỗi email mới: parse CV, score vs JD, phân loại, ghi vào ATS/HRM (nếu có) và gửi HR báo cáo định kỳ.

**Preconditions:**
- Agent có quyền đọc inbox tuyển dụng (IMAP / Microsoft Graph)
- JD đang tuyển đã được nhập vào system (linked với job_id)
- Tiêu chí đánh giá đã cấu hình cho từng vị trí
- GDPR/PDPA consent flow đã setup

**Trigger:** Email mới vào hộp tuyển dụng.

| Bước | Tên bước                            | Actor      | Công cụ              | Mô tả chi tiết                                                                                       | Cải tiến so với As-Is                       | Thời gian   |
| ---- | ----------------------------------- | ---------- | -------------------- | ---------------------------------------------------------------------------------------------------- | ------------------------------------------- | ----------- |
| 1    | Detect email mới                    | Hệ thống   | IMAP/Graph webhook    | Trigger khi có email mới vào folder tuyển dụng                                                       | Realtime                                    | < 5 giây    |
| 2    | Parse email + attachment            | Hệ thống   | CV parser            | Detect attachment (PDF/Word), extract text                                                           | Tự động                                     | 5-10 giây   |
| 3    | Identify vị trí ứng tuyển            | Hệ thống   | LLM                  | Từ subject hoặc nội dung email — match với job_id đang tuyển                                         | Tự động phân loại                           | < 5 giây    |
| 4    | Extract structured data từ CV       | Hệ thống   | LLM/parser           | Họ tên, email, phone, học vấn, kinh nghiệm, kỹ năng, ngôn ngữ                                        | Tự động                                     | 5-15 giây   |
| 5    | Score CV vs JD                      | Hệ thống   | LLM                  | Đối chiếu từng tiêu chí (kinh nghiệm, kỹ năng, học vấn, ngôn ngữ...) → tính điểm                      | Đồng nhất, có lý do rõ ràng                 | 5-10 giây   |
| 6    | Phân loại (Phù hợp/Cần xem xét/Loại) | Hệ thống   | Threshold rule       | Theo ngưỡng đã cấu hình                                                                              | Đồng nhất                                   | < 1 giây    |
| 7    | [Optional] Auto-reply ứng viên       | Hệ thống   | Email                | "Đã nhận CV, sẽ phản hồi trong N ngày" — [CHỜ HR XÁC NHẬN]                                           | Trải nghiệm tốt hơn                         | < 5 giây    |
| 8    | Lưu vào ATS/HRM                     | Hệ thống   | ATS/HRM API          | [CHỜ XÁC NHẬN có ATS]                                                                                | Tự động                                     | 1-3 giây    |
| 9    | Notify HR                           | Hệ thống   | Email/Teams          | Báo cáo định kỳ (daily digest) hoặc instant cho ứng viên "Phù hợp"                                   | HR ưu tiên đọc top candidates                | < 5 giây    |
| 10   | HR review                           | HR         | ATS/HRM/email        | Đọc top candidates đã được pre-screen                                                                | Chỉ tập trung vào shortlist                 | 1-3 phút/CV |

**Alternative Flows:**
- **A. Email không có CV:** Agent gửi auto-reply yêu cầu gửi lại với CV attachment
- **B. CV không parse được (ảnh chụp, scan kém):** Agent flag cho HR review thủ công
- **C. Ứng viên không khớp vị trí nào:** Agent tag "general" hoặc gợi ý vị trí gần nhất, để HR xem
- **D. Email từ recruiter agency:** Detect và route khác (giả sử có quy trình khác cho agency)

**Exception Flows:**
- **E-1.** ATS API down → save tạm vào DB internal, retry sau
- **E-2.** LLM lỗi/timeout → fallback rule-based scoring đơn giản, mark "needs review"
- **E-3.** PDPA: ứng viên gửi sai thông tin nhạy cảm (CMND, ảnh hộ chiếu) → mask trước khi lưu

**Postconditions:**
- CV được lưu trong ATS/HRM với score + phân loại
- HR nhận báo cáo
- Ứng viên nhận confirmation (nếu enable)
- Audit log đầy đủ

**Nỗ lực To-Be:**
- Thời gian/CV (agent processing): < 1 phút
- Thời gian HR review per CV (chỉ shortlist): 1-3 phút
- Tỷ lệ giảm: [Mục tiêu — CHỜ HR set]

---

### 4.3 So sánh As-Is vs To-Be

| Bước                        | As-Is                               | To-Be                                          | Cải tiến                                  |
| --------------------------- | ----------------------------------- | ---------------------------------------------- | ----------------------------------------- |
| Đọc + đánh giá CV           | HR thủ công 5-15 phút/CV            | Agent < 1 phút + HR review shortlist 1-3 phút  | ~70-80% thời gian                         |
| Đồng nhất tiêu chí          | Cảm tính, khác giữa các HR          | Đồng nhất theo JD config                       | Có thể audit, fair                        |
| Auto-reply ứng viên         | [CHỜ HR XÁC NHẬN]                   | Tự động (nếu enable)                           | Trải nghiệm ứng viên tốt hơn              |
| Lưu trữ + tracking          | [CHỜ HR XÁC NHẬN]                   | ATS/HRM tự động                                | Audit trail đầy đủ                        |
| Báo cáo cho Hiring Manager  | HR tổng hợp thủ công                | Auto-generate report                           | Realtime                                  |

---

## 5. Thông số đầu vào & Nguồn dữ liệu

### 5.1 Thông số đầu vào

| Thông số                    | Nguồn                  | Mô tả                                                  | Bắt buộc?                    |
| --------------------------- | ---------------------- | ------------------------------------------------------ | ---------------------------- |
| Email content               | Inbox tuyển dụng       | Subject + body + attachments                           | Có                           |
| CV file                     | Email attachment       | PDF/Word/text                                          | Có (nếu không → reject)      |
| Job ID / vị trí ứng tuyển   | Subject email + LLM    | Map vào danh sách vị trí đang tuyển                    | Có                           |
| JD content                  | Job DB                 | Yêu cầu công việc, kỹ năng, học vấn, kinh nghiệm        | Có                           |
| Tiêu chí đánh giá           | HR config              | Weight cho từng tiêu chí                                | Có                           |
| Threshold phân loại         | HR config              | Cut-off score cho mỗi nhóm                             | Có                           |

### 5.2 Nguồn dữ liệu

| Dữ liệu                       | Nguồn hệ thống                              | Trường / Ghi chú                                  |
| ----------------------------- | ------------------------------------------- | ------------------------------------------------- |
| Email                         | [CHỜ XÁC NHẬN: Microsoft Exchange / Gmail Workspace?] | -                                            |
| Job DB                        | [CHỜ XÁC NHẬN: HRM/ATS/internal DB]         | job_id, JD, status, deadline                      |
| CV storage                    | [CHỜ XÁC NHẬN]                              | GDPR-compliant                                    |
| ATS                           | [CHỜ XÁC NHẬN có ATS không]                 | Candidate profile, history                        |
| Tiêu chí đánh giá per vị trí  | [CHỜ HR cấu hình]                           | Có thể khác nhau theo job_type                     |

---

## 6. Quy trình lựa chọn & Tiêu chí chấm điểm

### 6.1 Quy trình scoring (tổng quan)

> Flow: Parse CV → Extract fields → Match JD requirements → Score per criterion → Weighted sum → Phân loại

| Bước                        | Nội dung                                                        | As-Is                       | To-Be                                          |
| --------------------------- | --------------------------------------------------------------- | --------------------------- | ---------------------------------------------- |
| 6.1.1 Parse CV              | Extract structured data                                         | HR đọc                      | LLM/parser tự động                             |
| 6.1.2 Match JD              | Map các trường CV vs requirements JD                            | HR cảm tính                 | Auto match + LLM judgment                      |
| 6.1.3 Score per tiêu chí    | Cho điểm từng tiêu chí (0-10)                                   | HR cảm tính                 | Theo bảng điểm config                          |
| 6.1.4 Tính tổng có trọng số | weighted_sum                                                    | HR cảm tính                 | Đồng nhất                                      |
| 6.1.5 Phân loại             | So với threshold                                                | HR quyết định               | Auto, HR có thể override                       |

### 6.2 Tiêu chí chấm điểm (đề xuất — CHỜ HR XÁC NHẬN cụ thể cho từng vị trí)

#### Tiêu chí 1: Kinh nghiệm

- **Ý nghĩa:** Số năm kinh nghiệm trong lĩnh vực/vị trí tương đương
- **Logic:** So sánh với yêu cầu trong JD
- **Bảng điểm:**

| Điều kiện                                     | Điểm |
| --------------------------------------------- | ---- |
| ≥ yêu cầu + 2 năm                             | 10   |
| ≥ yêu cầu                                     | 8    |
| Thấp hơn yêu cầu 1 năm                        | 5    |
| Thấp hơn yêu cầu 2+ năm                       | 2    |
| Không có kinh nghiệm liên quan                | 0    |

- **Trọng số:** [CHỜ HR XÁC NHẬN — ví dụ 30%]

#### Tiêu chí 2: Kỹ năng (Hard skills)

- **Ý nghĩa:** Match kỹ năng kỹ thuật yêu cầu trong JD
- **Logic:** Đếm số kỹ năng match / số yêu cầu × 10
- **Bảng điểm:**

| % kỹ năng match | Điểm |
| --------------- | ---- |
| ≥ 90%           | 10   |
| ≥ 70%           | 8    |
| ≥ 50%           | 6    |
| ≥ 30%           | 3    |
| < 30%           | 0    |

- **Trọng số:** [CHỜ HR XÁC NHẬN — ví dụ 30%]

#### Tiêu chí 3: Học vấn

- **Ý nghĩa:** Bằng cấp đáp ứng yêu cầu JD
- **Bảng điểm:**

| Điều kiện                          | Điểm |
| ---------------------------------- | ---- |
| Cao hơn yêu cầu (Master vs Bachelor) | 10   |
| Đúng yêu cầu                        | 8    |
| Liên quan nhưng khác chuyên ngành   | 5    |
| Không liên quan                     | 0    |

- **Trọng số:** [CHỜ HR XÁC NHẬN — ví dụ 15%]

#### Tiêu chí 4: Ngôn ngữ

- **Ý nghĩa:** Năng lực ngoại ngữ (nếu JD yêu cầu)
- **Bảng điểm:**

| Điều kiện                          | Điểm |
| ---------------------------------- | ---- |
| Có chứng chỉ ≥ yêu cầu              | 10   |
| Tự đánh giá tương đương yêu cầu     | 7    |
| Thấp hơn yêu cầu                    | 3    |
| Không đề cập / không có             | 0    |

- **Trọng số:** [CHỜ HR XÁC NHẬN — ví dụ 10%]

#### Tiêu chí 5: Soft skills / Văn hoá

- **Ý nghĩa:** Phù hợp văn hoá NOIS qua phân tích cover letter, project, giải thưởng...
- **Logic:** LLM phân tích narrative
- **Bảng điểm:** [CHỜ HR XÁC NHẬN]
- **Trọng số:** [CHỜ HR XÁC NHẬN — ví dụ 15%]

### 6.3 Tiêu chí bổ sung (Suggested)

| #   | Tiêu chí                                  | Ý nghĩa                                                                                            | Áp dụng? |
| --- | ----------------------------------------- | -------------------------------------------------------------------------------------------------- | -------- |
| 1   | **Trọng số tuỳ chỉnh per vị trí**         | Vị trí senior weighted khác vị trí junior; kỹ thuật khác kinh doanh                                | [ ]      |
| 2   | **Job hopping detection**                 | Đánh giá tần suất nhảy việc — quá ngắn ở mỗi nơi → trừ điểm                                        | [ ]      |
| 3   | **Project relevance**                     | Đánh giá mức độ liên quan của project trong CV vs công việc tuyển                                  | [ ]      |
| 4   | **Cultural fit signals**                  | Pattern ngôn ngữ trong cover letter, side project, hoạt động cộng đồng                             | [ ]      |
| 5   | **Salary expectation match**              | Nếu ứng viên ghi mức lương kỳ vọng → so với budget vị trí                                          | [ ]      |
| 6   | **Location / remote flexibility**         | Phù hợp với yêu cầu địa điểm                                                                       | [ ]      |
| 7   | **Diversity blind screening**             | Ẩn thông tin giới tính/tuổi/ảnh trong report cho HR để giảm bias                                   | [ ]      |
| 8   | **Reference / background check ready**    | CV có liệt kê reference không                                                                      | [ ]      |
| 9   | **Tổng điểm có giải thích (XAI)**         | Mỗi score kèm reasoning để HR review                                                               | [ ]      |
| 10  | **Re-applicant detection**                | Ứng viên đã apply trước đó → flag history                                                          | [ ]      |

---

## 7. Business Rules

| #     | Rule                                       | Mô tả chi tiết                                                                                  | Áp dụng khi                              |
| ----- | ------------------------------------------ | ----------------------------------------------------------------------------------------------- | ---------------------------------------- |
| BR-1  | HR có quyền override                        | Agent score là gợi ý, HR có thể điều chỉnh phân loại                                            | Mọi candidate                            |
| BR-2  | Auto-reply ứng viên                        | [CHỜ HR XÁC NHẬN: có/không, content thế nào]                                                    | Mọi CV nhận được                         |
| BR-3  | GDPR/PDPA compliance                       | Lưu CV theo policy [CHỜ legal — bao lâu, ở đâu, ai access được]                                 | Lưu/xoá CV                               |
| BR-4  | Tuyệt đối không phân biệt                   | Không dùng giới tính/tuổi/dân tộc/tôn giáo trong scoring                                        | Mọi scoring                              |
| BR-5  | Diversity blind option                     | [CHỜ HR XÁC NHẬN: có ẩn ảnh/giới tính trong report cho HR không]                                | -                                        |
| BR-6  | Threshold tuỳ chỉnh per vị trí             | Junior vs Senior threshold khác nhau                                                            | Khi config vị trí                        |
| BR-7  | Re-applicant policy                        | [CHỜ HR XÁC NHẬN: ứng viên cũ apply lại có ưu tiên/trừ điểm không]                              | Khi detect duplicate                     |
| BR-8  | Recruiter agency separation                | Email từ agency có quy trình khác [CHỜ HR XÁC NHẬN]                                             | Khi detect agency                        |
| BR-9  | Audit trail                                | Mọi quyết định agent đều log: input CV, JD, scoring breakdown, final classification             | Mọi xử lý                                |
| BR-10 | HR review trước khi reject hard            | Agent KHÔNG tự gửi reject email — phải HR confirm                                                | Khi auto-reply enable                    |

---

## 8. Validation & Constraints

| #    | Rule                                    | Mô tả                                                            | Xử lý khi vi phạm                |
| ---- | --------------------------------------- | ---------------------------------------------------------------- | -------------------------------- |
| V-1  | Email có CV attachment                  | Phải có file CV                                                   | Auto-reply yêu cầu gửi lại       |
| V-2  | CV format hỗ trợ                        | PDF, Word, text                                                  | Reject + auto-reply              |
| V-3  | CV parse được                           | Đủ thông tin tối thiểu (tên, email, kinh nghiệm)                  | Flag manual review               |
| V-4  | JD đang active                          | Vị trí phải còn tuyển                                            | Reject + auto-reply              |
| V-5  | Spam detection                          | Filter email spam/phishing                                       | Auto-delete hoặc flag            |
| V-6  | Duplicate                               | Detect re-applicant trong N tháng                                | Tag + áp dụng BR-7               |
| V-7  | PDPA — sensitive info                   | Detect CMND/passport/ảnh thẻ trong CV                             | Mask hoặc cảnh báo HR            |
| V-8  | Bias check                              | Reasoning agent đưa ra không chứa từ phân biệt                    | Block + log                      |
| V-9  | Score consistency                       | Sanity check: weighted sum đúng                                  | Block + log                      |

---

## 9. UI/UX

### 9.1 Giao diện

- **Kênh:** [CHỜ XÁC NHẬN: Web app / ATS extension / email digest]
- **HR dashboard:** danh sách CV theo job, sắp xếp theo score, filter theo phân loại
- **Detail view:** CV preview + scoring breakdown + reasoning + nút override classification

### 9.2 Trải nghiệm

- **Realtime processing:** CV được scoring trong < 1 phút từ khi nhận email
- **Daily digest:** HR nhận summary email mỗi sáng (vd: 10 CV mới — 3 phù hợp / 5 cần xem xét / 2 loại)
- **Override dễ dàng:** HR click 1 nút để thay đổi classification + log lý do
- **Explainability:** Mỗi score có reasoning từ LLM ("Đáp ứng 4/5 yêu cầu kỹ thuật, thiếu kinh nghiệm với React Native")

### 9.3 Hiển thị kết quả

| Tên trường              | Mô tả                                                   | Rule                              |
| ----------------------- | ------------------------------------------------------- | --------------------------------- |
| Tên ứng viên            | Họ tên                                                  | Mask nếu blind mode                |
| Vị trí ứng tuyển        | Job ID + tên                                             | -                                 |
| Tổng điểm               | Weighted sum (0-100)                                    | Color coded                       |
| Phân loại               | Phù hợp / Cần xem xét / Không phù hợp                   | Color coded                       |
| Điểm từng tiêu chí      | Kinh nghiệm / Kỹ năng / Học vấn / Ngôn ngữ / Văn hoá   | Bar chart                         |
| Reasoning               | Giải thích từ LLM                                        | Tooltip/expand                    |
| CV preview              | PDF preview                                              | Inline viewer                     |
| Email gốc               | Link email gốc                                           | -                                 |
| Action                  | Override / Move to next stage / Reject                  | Button                            |

---

## 10. Dữ liệu đầu vào & đầu ra

### 10.1 Input

| Nguồn         | Trường                | Kiểu dữ liệu | Ghi chú                              |
| ------------- | --------------------- | ------------ | ------------------------------------ |
| Email         | from, subject, body   | String       |                                      |
| Email         | attachments           | Binary       | PDF/Word/text                        |
| Job DB        | JD content            | Text         | Yêu cầu công việc                    |
| Job DB        | Tiêu chí đánh giá     | JSON         | Weight per criterion                 |
| Job DB        | Threshold             | JSON         | Cut-off scores                        |

### 10.2 Output

| Loại                          | Trường                                                                                                | Mô tả                                            |
| ----------------------------- | ----------------------------------------------------------------------------------------------------- | ------------------------------------------------ |
| Candidate record (ATS/HRM)    | name, email, phone, education, experience, skills, languages, score, classification, reasoning       |                                                  |
| HR notification                | Subject: "X CV mới cho [Job]", Body: top candidates                                                   | Email/Teams                                      |
| Auto-reply ứng viên            | "Cám ơn đã ứng tuyển. CV của bạn đã được nhận..."                                                     | Email — [CHỜ HR XÁC NHẬN content]                |
| Audit log                      | timestamp, candidate_id, job_id, scoring breakdown, agent version                                     | Log DB — bắt buộc cho compliance                 |
| HR daily digest                | Summary toàn bộ CV nhận trong ngày                                                                    | Email — [CHỜ XÁC NHẬN giờ gửi]                   |

---

## 11. Requirements

### 11.1 Functional Requirements

| ID    | Mô tả                                                                                                  | Ưu tiên     |
| ----- | ------------------------------------------------------------------------------------------------------ | ----------- |
| FR-1  | Agent monitor inbox tuyển dụng và detect email mới                                                     | Must        |
| FR-2  | Agent parse CV (PDF/Word/text) thành structured data                                                   | Must        |
| FR-3  | Agent identify job_id ứng viên đang ứng tuyển                                                          | Must        |
| FR-4  | Agent score CV vs JD theo các tiêu chí có trọng số                                                     | Must        |
| FR-5  | Agent phân loại theo threshold cấu hình                                                                | Must        |
| FR-6  | Agent giải thích reasoning cho mỗi score (XAI)                                                         | Must        |
| FR-7  | Agent lưu CV + metadata vào ATS/HRM hoặc DB internal                                                   | Must        |
| FR-8  | Agent gửi auto-reply xác nhận đã nhận CV                                                                | [CHỜ HR XÁC NHẬN bật/tắt] |
| FR-9  | Agent gửi HR notification (instant cho top candidate, daily digest cho cả batch)                       | Must        |
| FR-10 | HR có thể override classification và log lý do                                                          | Must        |
| FR-11 | Agent detect duplicate (re-applicant)                                                                  | Should      |
| FR-12 | Agent mask sensitive info (CMND/passport)                                                              | Must        |
| FR-13 | Agent flag CV không parse được cho HR review thủ công                                                   | Must        |
| FR-14 | Diversity blind mode (ẩn thông tin nhân khẩu)                                                          | Should      |
| FR-15 | Generate report cho Hiring Manager                                                                     | Should      |

### 11.2 Non-Functional Requirements

| ID    | Category        | Mô tả                                                  | Target                                  |
| ----- | --------------- | ------------------------------------------------------ | --------------------------------------- |
| NFR-1 | Performance     | Time-to-process per CV                                 | < 1 phút                                |
| NFR-2 | Performance     | Throughput                                             | 100 CV/giờ                              |
| NFR-3 | Reliability     | Uptime                                                 | > 99%                                   |
| NFR-4 | Security        | Auth + RBAC để access ATS/HRM                          | Bắt buộc                                |
| NFR-5 | Security        | Encryption at rest cho CV                              | Bắt buộc                                |
| NFR-6 | Compliance      | GDPR/PDPA compliance                                   | [CHỜ legal review]                      |
| NFR-7 | Maintainability | Tiêu chí chấm điểm dễ thay đổi (config UI)             | -                                       |
| NFR-8 | Auditability    | Mọi quyết định có log + có thể replay                  | Bắt buộc                                |
| NFR-9 | Bias            | Periodic audit để detect bias trong scoring             | Hàng quý                                |

---

## 12. Xử lý lỗi & Ngoại lệ

| #    | Tình huống                          | Mô tả                                                                                | Cách xử lý                                                                              |
| ---- | ----------------------------------- | ------------------------------------------------------------------------------------ | --------------------------------------------------------------------------------------- |
| E-1  | Email không có CV                   | Subject hint là tuyển dụng nhưng không có attachment                                  | Auto-reply yêu cầu gửi lại với CV đính kèm                                              |
| E-2  | CV format không hỗ trợ              | Image, video, link Drive                                                              | Reject + hướng dẫn format support                                                       |
| E-3  | CV parse fail                       | OCR thất bại, file corrupt                                                            | Flag manual review, notify HR                                                           |
| E-4  | Không match job_id                  | Subject không rõ vị trí                                                               | Tag "general" hoặc gợi ý vị trí gần nhất, để HR triage                                  |
| E-5  | LLM timeout                         | Scoring quá lâu                                                                       | Retry; fail → fallback rule-based + flag "needs review"                                 |
| E-6  | ATS/HRM down                        | API không phản hồi                                                                    | Save tạm vào DB internal, retry; sau N retry fail → email HR                            |
| E-7  | Spam/phishing                       | Email không phải ứng tuyển                                                            | Filter spam, auto-delete                                                                |
| E-8  | PII trong CV                        | CV chứa CMND, ảnh hộ chiếu                                                            | Mask trước khi lưu, alert HR                                                            |
| E-9  | Bias trong reasoning                | LLM output chứa từ phân biệt                                                          | Block, log, escalate dev team                                                            |
| E-10 | HR override quá nhiều                | HR override > X% suggestions → có thể agent không tin cậy                             | Trigger model retraining alert                                                          |

---

## 13. Test Cases

| TC ID  | Category           | Mô tả                                                       | Điều kiện                                            | Kết quả mong đợi                                                                |
| ------ | ------------------ | ----------------------------------------------------------- | ---------------------------------------------------- | ------------------------------------------------------------------------------- |
| TC-01  | Happy path          | CV PDF chuẩn, JD match cao                                  | CV đầy đủ, JD active                                 | Score > 80, phân loại "Phù hợp", lưu ATS                                        |
| TC-02  | Happy path          | CV Word, kinh nghiệm thấp                                   | CV đầy đủ, JD yêu cầu senior                         | Score 50-70, phân loại "Cần xem xét"                                            |
| TC-03  | Reject               | CV không match yêu cầu kỹ năng                              | CV thiếu kỹ năng chính                               | Score < 50, phân loại "Không phù hợp"                                            |
| TC-04  | No CV               | Email không có attachment                                   | -                                                    | Auto-reply yêu cầu gửi CV                                                        |
| TC-05  | Format không support | Email có CV dạng ảnh                                        | -                                                    | Reject + hướng dẫn format                                                       |
| TC-06  | Parse fail           | CV PDF scan kém                                             | -                                                    | Flag manual review                                                              |
| TC-07  | Job not found        | Subject không match vị trí nào                              | -                                                    | Tag "general", HR triage                                                        |
| TC-08  | Duplicate            | Cùng email apply lần 2                                      | Đã có record trong 6 tháng                           | Flag duplicate, áp dụng BR-7                                                    |
| TC-09  | Bias detection       | Reasoning chứa "không phù hợp vì là nữ"                     | -                                                    | Block, log, alert dev team                                                      |
| TC-10  | PII masking          | CV có ảnh CMND                                              | -                                                    | Mask trước khi lưu                                                              |
| TC-11  | LLM timeout          | LLM API timeout                                             | -                                                    | Fallback rule-based, flag "needs review"                                        |
| TC-12  | ATS down             | ATS API trả 500                                             | -                                                    | Save tạm DB internal, retry                                                     |
| TC-13  | HR override          | HR đổi "Cần xem xét" → "Phù hợp"                            | -                                                    | Log change, update record                                                       |
| TC-14  | Daily digest         | Sau 1 ngày                                                   | Có 10 CV mới                                         | Email digest gửi đúng giờ với summary                                           |
| TC-15  | Auto-reply           | CV nhận thành công                                          | Auto-reply enabled                                   | Ứng viên nhận confirmation < 1 phút                                              |
| TC-16  | Diversity blind     | Mode bật                                                     | -                                                    | Report HR ẩn ảnh + giới tính + tuổi                                              |
| TC-17  | Concurrency         | 50 email vào cùng lúc                                       | -                                                    | Tất cả được xử lý trong < 5 phút                                                 |

---

## 14. Nỗ lực & KPIs

### 14.1 So sánh nỗ lực

| Mục                                | As-Is                            | To-Be                                   | Giảm                              |
| ---------------------------------- | -------------------------------- | --------------------------------------- | --------------------------------- |
| Thời gian sàng lọc/CV              | 5-15 phút                        | < 1 phút (agent) + 1-3 phút (HR review shortlist) | ~70-80%                  |
| Tỷ lệ sót ứng viên tốt              | [CHỜ HR XÁC NHẬN baseline]       | [Mục tiêu giảm còn < 5%]                | [CHỜ baseline]                    |
| Đồng nhất giữa các Recruiter       | Không nhất quán                  | Đồng nhất theo config                   | -                                 |
| Auto-reply ứng viên                | [CHỜ HR XÁC NHẬN]                | 100% (nếu enable)                       | -                                 |

### 14.2 KPIs đo lường

| KPI                              | Mô tả                                                                | Target                              |
| -------------------------------- | -------------------------------------------------------------------- | ----------------------------------- |
| Time-to-screen                   | Thời gian từ khi nhận CV → phân loại                                 | < 1 phút                            |
| HR override rate                 | % suggestions HR thay đổi                                            | < 20% (nếu cao → cần retrain)       |
| Time saved per Recruiter         | Số giờ HR/tuần được giải phóng                                       | [CHỜ HR set baseline]               |
| Candidate experience score        | Survey ứng viên                                                       | [CHỜ HR thiết kế]                   |
| Hiring quality                   | % ứng viên được agent shortlist mà pass phỏng vấn                    | [CHỜ baseline]                      |
| False reject rate                | % "Không phù hợp" mà sau đó HR override thành "Phù hợp"              | < 5%                                |
| False accept rate                | % "Phù hợp" mà HR loại                                                | < 15%                               |
| Audit pass                       | % quyết định có log đầy đủ                                            | 100%                                |

### 14.3 Success Criteria

- Agent processing thành công > 95% CV nhận được (không count file format không support)
- HR override rate < 20%
- HR satisfaction tăng [CHỜ baseline]
- Compliance audit pass (GDPR/PDPA, no bias)
- Hiring quality không suy giảm so với baseline thủ công

---

## 15. Phụ lục

### 15.1 Glossary

| Thuật ngữ        | Định nghĩa                                                              |
| ---------------- | ----------------------------------------------------------------------- |
| ATS              | Applicant Tracking System — hệ thống quản lý ứng viên                   |
| CV               | Curriculum Vitae — sơ yếu lý lịch                                       |
| JD               | Job Description                                                          |
| Scoring          | Quá trình tính điểm CV theo tiêu chí                                    |
| Shortlist        | Danh sách ứng viên được chọn vào vòng tiếp theo                          |
| XAI              | Explainable AI — AI có giải thích lý do quyết định                       |
| Diversity blind  | Ẩn thông tin nhân khẩu để giảm bias                                     |
| GDPR/PDPA        | Luật bảo vệ dữ liệu cá nhân (EU / Việt Nam)                              |

### 15.2 Related Use Cases

- UC-RC-01: Recruitment — Viết & đăng bài tuyển dụng (cùng nhóm Recruitment Agent)

### 15.3 Tài liệu tham chiếu

- ATS docs: [CHỜ HR XÁC NHẬN tool]
- GDPR: https://gdpr.eu/
- PDPA Vietnam: [CHỜ legal cung cấp văn bản hiện hành]
- AI fairness guidelines: [CHỜ define]

### 15.4 Ví dụ tính toán chi tiết

**Scenario:** Ứng viên Nguyễn Văn B apply vị trí "Senior Backend Engineer"

**JD yêu cầu:**
- Kinh nghiệm: ≥ 5 năm
- Kỹ năng: Node.js, PostgreSQL, AWS, Docker, CI/CD
- Học vấn: Cử nhân CNTT
- Ngôn ngữ: Tiếng Anh đọc hiểu

**CV của ứng viên:**
- Kinh nghiệm: 6 năm (5 năm Node.js, 1 năm Java)
- Kỹ năng liệt kê: Node.js, PostgreSQL, MongoDB, Docker, Jenkins
- Học vấn: Cử nhân CNTT BKHN
- Ngôn ngữ: TOEIC 750

**Scoring:**

| Tiêu chí       | Score | Lý do                                              | Weight | Weighted |
| -------------- | ----- | -------------------------------------------------- | ------ | -------- |
| Kinh nghiệm    | 8     | 6 năm > yêu cầu 5 năm (đạt mức ≥ yêu cầu)          | 30%    | 2.4      |
| Kỹ năng        | 6     | 3/5 match (Node, PostgreSQL, Docker); thiếu AWS, CI/CD chính (có Jenkins ~ tương đương) → 60% match | 30%    | 1.8 |
| Học vấn        | 8     | Đúng yêu cầu                                       | 15%    | 1.2      |
| Ngôn ngữ       | 7     | TOEIC 750 ~ tương đương yêu cầu đọc hiểu           | 10%    | 0.7      |
| Soft skills    | 7     | Cover letter có dẫn chứng cụ thể về teamwork       | 15%    | 1.05     |
| **Total**      |       |                                                    | 100%   | **7.15** (~71.5/100) |

**Threshold (giả định):**
- ≥ 80: Phù hợp
- 60-79: Cần xem xét
- < 60: Không phù hợp

**→ Phân loại: "Cần xem xét"**

**Reasoning agent gửi HR:** "Ứng viên có kinh nghiệm tốt (6 năm Node.js), học vấn đúng. Tuy nhiên thiếu kinh nghiệm AWS — yêu cầu quan trọng. CI/CD có Jenkins không phải stack NOIS dùng (nếu NOIS yêu cầu cụ thể). Đề xuất phỏng vấn để verify khả năng học AWS nhanh."

---

## Open Questions tổng hợp

> Các câu hỏi quan trọng cần HR trả lời trước khi spec hoàn thiện. Khuyến nghị tổng hợp vào buổi họp 15-30 phút với HR.

### Quy trình hiện tại
- [ ] Hộp mail tuyển dụng hiện tại là gì? Ai mở email đầu tiên?
- [ ] Quy trình đầy đủ khi nhận CV: ai xem? phân loại bằng gì? lưu ở đâu?
- [ ] Có ATS/HRM module recruitment đang dùng không? Nếu có, tên hệ thống và API access?
- [ ] HR phản hồi ứng viên thế nào hiện tại — gửi auto-reply không? Sau bao lâu phản hồi shortlist/loại?
- [ ] Số CV nhận trung bình/tuần? Số vị trí tuyển đồng thời?

### Tiêu chí đánh giá
- [ ] Tiêu chí đánh giá cho từng loại vị trí (junior/mid/senior, kỹ thuật/kinh doanh/operation)?
- [ ] Trọng số mỗi tiêu chí — có khác nhau theo vị trí?
- [ ] Threshold phân loại (cut-off scores)?
- [ ] Có tiêu chí soft skills/cultural fit không? Cách đánh giá?

### Compliance & ethics
- [ ] PDPA/GDPR: lưu CV bao lâu? Ai access được?
- [ ] Diversity blind mode: có yêu cầu ẩn ảnh/giới tính/tuổi không?
- [ ] Có quy định về bias check không? Audit định kỳ?
- [ ] Re-applicant policy: ứng viên cũ apply lại có ưu tiên/trừ điểm không?

### Output & integration
- [ ] HR muốn nhận báo cáo dạng nào: instant cho top candidate, daily digest, hay cả 2?
- [ ] Có cần report cho Hiring Manager không? Format?
- [ ] Auto-reply ứng viên: bật/tắt? Content?
- [ ] Recruiter agency có quy trình riêng không?

### Kỹ thuật
- [ ] Email service: Microsoft Exchange (Graph API) hay Gmail Workspace?
- [ ] Có ATS API tích hợp được không? Nếu chưa có ATS → save vào DB internal?
- [ ] Storage cho CV (compliance + cost)?
- [ ] Quy mô đồng thời (peak hour CV/giờ)?
