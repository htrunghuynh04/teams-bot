# Recruitment Agent — Hỗ trợ viết & đăng bài tuyển dụng — Use Case Spec

> **Status:** DRAFT — phần lớn nội dung **CHỜ HR cung cấp thông tin**. File này được tạo theo template để có khung làm việc; sau khi HR cung cấp đáp án các câu hỏi mở (xem Section "Open Questions"), spec sẽ được cập nhật v0.2.

## Version Control

| Version | Date       | Author             | Changes                                     |
| ------- | ---------- | ------------------ | ------------------------------------------- |
| 0.1     | 2026-04-28 | [Tên người soạn]   | Initial draft — khung template, chờ HR fill |

---

## 1. Thông tin chung

| Mục                                  | Nội dung                                                                                                                                                                                                                |
| ------------------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Use Case ID**                      | UC-RC-01                                                                                                                                                                                                                |
| **Tên Use Case**                     | Hỗ trợ HR Recruiter soạn thảo và đăng bài tuyển dụng đa nền tảng                                                                                                                                                        |
| **Phiên bản / Ngày**                 | 0.1 / 2026-04-28                                                                                                                                                                                                        |
| **Mục đích**                         | Tự động hoá phần soạn thảo nội dung và đăng bài tuyển dụng lên các nền tảng media (Facebook, LinkedIn...) dựa trên JD, giúp HR Recruiter tiết kiệm thời gian và đảm bảo tính nhất quán nội dung.                        |
| **Phạm vi**                          | AI agent hỗ trợ workflow: nhận JD → sinh nội dung bài đăng phù hợp với từng nền tảng → [CHỜ HR XÁC NHẬN: agent tự đăng hay chỉ soạn draft cho HR review/đăng thủ công].                                                |
| **Tóm tắt (Summary)**                | HR cung cấp JD → agent sinh draft bài đăng tối ưu cho từng platform (caption ngắn cho Facebook, format chuyên nghiệp cho LinkedIn...) → HR review/chỉnh sửa → [agent đăng / HR đăng thủ công].                          |
| **Mô tả vấn đề (Problem Statement)** | [CHỜ HR XÁC NHẬN: vấn đề hiện tại — HR mất thời gian viết bài, nội dung không nhất quán, mỗi platform phải tuỳ biến lại, hay vấn đề khác]                                                                                |

---

## 2. Stakeholders & Actor

### 2.1 Stakeholders

| Vai trò                | Trách nhiệm                                                                                            |
| ---------------------- | ------------------------------------------------------------------------------------------------------ |
| **Primary Actor**      | HR Recruiter — người sử dụng agent để soạn/đăng bài                                                    |
| **Secondary Actor(s)** | [CHỜ HR XÁC NHẬN: Hiring Manager (cung cấp JD)? Marketing team (review brand voice)? Social media manager?] |
| **Người phê duyệt**    | [CHỜ XÁC NHẬN: HR Manager? Hiring Manager?]                                                            |
| **Đội ngũ phát triển** | Team intern NOIS                                                                                       |
| **Quản trị hệ thống**  | IT team — quản lý credential các nền tảng social media                                                 |

### 2.2 Hệ thống / Công cụ tương tác

| Công cụ / Hệ thống   | Mục đích                                          | Input / Output                                              |
| -------------------- | ------------------------------------------------- | ----------------------------------------------------------- |
| AI Agent platform    | Giao diện cho HR Recruiter                        | Input: JD + chỉ định platform. Output: draft + post status  |
| Facebook Graph API   | [CHỜ HR XÁC NHẬN có dùng]                         | [CHỜ XÁC NHẬN page, permission]                             |
| LinkedIn API         | [CHỜ HR XÁC NHẬN có dùng]                         | [CHỜ XÁC NHẬN account, permission]                          |
| [Nền tảng khác]      | [CHỜ HR XÁC NHẬN: TopCV, ITViec, VietnamWorks?]   |                                                             |
| JD repository        | [CHỜ HR XÁC NHẬN: JD lưu ở đâu]                   |                                                             |

---

## 3. Pain Points

> **[CHỜ HR XÁC NHẬN]** — HR cần mô tả 2-3 pain point cụ thể của quy trình hiện tại.

### Pain Point 1: [CHỜ HR XÁC NHẬN]

- **Mô tả:** [CHỜ HR — ví dụ: "HR mất X giờ mỗi lần viết bài cho 1 vị trí mới"]
- **Tác động:** [CHỜ HR]
- **Tần suất:** [CHỜ HR — bao nhiêu vị trí tuyển/tháng]
- **Chi phí (ước tính):** [CHỜ HR]
- **Người bị ảnh hưởng:** [CHỜ HR]

### Pain Point 2: [CHỜ HR XÁC NHẬN]

*(Có thể là: nội dung không nhất quán giữa các platform, lỗi typo/format, brand voice không đồng nhất, không biết tối ưu cho thuật toán platform...)*

### Pain Point 3: [CHỜ HR XÁC NHẬN]

*(Có thể là: theo dõi hiệu quả bài đăng, phản hồi từ ứng viên, A/B test...)*

---

## 4. Workflow

### 4.1 As-Is (Hiện trạng)

**Mô tả tổng quan:** [CHỜ HR XÁC NHẬN — quy trình viết & đăng bài hiện tại]

**Preconditions:** [CHỜ HR — JD có sẵn? Template có không?]

**Trigger:** [CHỜ HR — khi nào HR bắt đầu viết bài: có request từ Hiring Manager? Theo schedule định kỳ?]

| Bước | Tên bước                | Actor | Công cụ | Mô tả chi tiết            | Thời gian |
| ---- | ----------------------- | ----- | ------- | ------------------------- | --------- |
| 1    | [CHỜ HR fill]           |       |         |                           |           |
| 2    | [CHỜ HR fill]           |       |         |                           |           |
| 3    | [CHỜ HR fill]           |       |         |                           |           |

**Câu hỏi gợi ý cho HR:**
- Ai viết JD ban đầu? Hiring Manager hay HR?
- HR lấy template từ đâu? Có template chuẩn cho từng loại vị trí không?
- HR viết caption/bài đăng dựa trên gì? Tự sáng tạo hay copy-paste có chỉnh sửa?
- Bài thường đăng ở những nền tảng nào? Lịch đăng thế nào (cùng lúc / tuần tự)?
- Có cần ai review trước khi đăng không?
- HR theo dõi hiệu quả bài đăng thế nào (engagement, applies)?

**Alternative / Exception:** [CHỜ HR]

**Postconditions:** [CHỜ HR]

**Nỗ lực As-Is:** [CHỜ HR — thời gian/bài, số bài/tuần]

---

### 4.2 To-Be (Khi áp dụng AI Agent)

**Mô tả tổng quan:** HR cung cấp JD (file hoặc text) + chỉ định platform → agent sinh draft tối ưu cho từng platform → HR review → publish.

**Preconditions:**
- Agent đã được cấu hình credential cho các platform mong muốn
- HR có JD ở định dạng agent đọc được [CHỜ XÁC NHẬN: Word/PDF/text/link]
- Brand guideline / tone-of-voice được train vào agent [CHỜ HR cung cấp]

**Trigger:** HR cần tuyển 1 vị trí, mở agent.

| Bước | Tên bước                                | Actor                  | Công cụ        | Mô tả chi tiết                                                                                            | Cải tiến so với As-Is                       | Thời gian   |
| ---- | --------------------------------------- | ---------------------- | -------------- | --------------------------------------------------------------------------------------------------------- | ------------------------------------------- | ----------- |
| 1    | HR cung cấp JD                          | HR                     | Agent          | Upload file hoặc paste text JD                                                                            | -                                           | < 1 phút    |
| 2    | HR chọn platform                        | HR                     | Agent          | Chọn 1+ nền tảng (Facebook, LinkedIn, ...)                                                                | -                                           | < 1 phút    |
| 3    | Agent extract key info từ JD            | Hệ thống               | Agent (LLM)    | Tự động trích: title, requirements, benefits, deadline...                                                  | Tự động vs đọc/copy thủ công                | 5-10 giây   |
| 4    | Agent sinh draft cho từng platform      | Hệ thống               | Agent (LLM)    | Mỗi platform có format khác (FB: caption ngắn + hashtag; LinkedIn: chuyên nghiệp + cấu trúc)              | Đa platform 1 click                         | 10-20 giây  |
| 5    | HR review/chỉnh sửa                     | HR                     | Agent          | Edit inline, agent gợi ý chỉnh sửa thêm                                                                   | -                                           | 2-5 phút    |
| 6    | [CHỜ XÁC NHẬN: agent đăng / HR đăng]    | [CHỜ]                  | Platform API   | [CHỜ HR XÁC NHẬN agent có quyền tự đăng không]                                                            | Tự động (nếu enable)                        | < 1 phút    |
| 7    | Lưu metadata bài đăng                   | Hệ thống               | DB             | URL bài đăng, platform, ngày đăng, vị trí tuyển — để track hiệu quả                                       | Mới                                         | < 1 giây    |

**Alternative Flows:**
- **A. JD chưa hoàn thiện:** Agent gợi ý field còn thiếu (deadline, mức lương, benefits...) trước khi sinh bài
- **B. Đăng nhiều platform:** Agent sinh draft riêng cho từng platform; HR review từng cái
- **C. Re-post:** HR muốn đăng lại bài cũ → agent tạo phiên bản mới (refresh wording)

**Exception Flows:**
- **E-1.** Platform API lỗi → save draft, thông báo HR đăng thủ công
- **E-2.** Token hết hạn → request HR re-auth
- **E-3.** Bài bị platform reject (vi phạm policy) → agent thông báo lý do và đề xuất chỉnh sửa

**Postconditions:**
- Bài đăng xuất hiện trên platform (nếu agent tự đăng)
- Metadata lưu để track hiệu quả

**Nỗ lực To-Be:** [Mục tiêu — CHỜ HR set]

---

### 4.3 So sánh As-Is vs To-Be

| Bước                     | As-Is                | To-Be              | Cải tiến                     |
| ------------------------ | -------------------- | ------------------ | ---------------------------- |
| Soạn nội dung bài đăng   | [CHỜ HR fill As-Is]  | < 5 phút (agent)   | [CHỜ baseline để tính %]     |
| Tuỳ biến cho từng platform | [CHỜ HR fill]       | Tự động trong 1 lần | [CHỜ]                        |
| Đăng bài                 | [CHỜ HR fill]        | [CHỜ enable auto-post hay không] | [CHỜ]              |
| Track hiệu quả           | [CHỜ HR fill]        | Tự động lưu metadata | [CHỜ]                       |

---

## 5. Thông số đầu vào & Nguồn dữ liệu

### 5.1 Thông số đầu vào

| Thông số                    | Nguồn         | Mô tả                                                  | Bắt buộc?                    |
| --------------------------- | ------------- | ------------------------------------------------------ | ---------------------------- |
| JD (Job Description)        | HR            | File hoặc text                                         | Có                           |
| Platform target             | HR            | Facebook / LinkedIn / khác                             | Có                           |
| Vị trí tuyển                | JD/HR         | Tên vị trí                                             | Có                           |
| Deadline ứng tuyển          | JD/HR         | Ngày                                                   | [CHỜ HR XÁC NHẬN]            |
| Brand voice / tone          | HR config     | Format/style của NOIS                                  | [CHỜ HR cung cấp guideline]  |
| Hashtag mặc định            | HR config     | Hashtag NOIS tiêu chuẩn                                | [CHỜ HR cung cấp]            |
| Hình ảnh kèm theo           | HR            | [CHỜ XÁC NHẬN: agent có sinh ảnh không, hay HR upload] | [CHỜ]                        |

### 5.2 Nguồn dữ liệu

| Dữ liệu                       | Nguồn                                  | Trường / Ghi chú                                                          |
| ----------------------------- | -------------------------------------- | ------------------------------------------------------------------------- |
| JD repository                 | [CHỜ HR XÁC NHẬN: SharePoint/Drive/HRM]| -                                                                         |
| Brand guideline               | [CHỜ Marketing/HR cung cấp]            | Tone, từ khoá, hashtag chuẩn                                              |
| Lịch sử bài đăng              | [CHỜ HR/Marketing]                     | Để học pattern bài hay                                                    |
| Platform credentials          | IT vault                               | Token, page ID, app ID                                                    |

---

## 6. Quy trình lựa chọn & Tiêu chí chấm điểm

> **Note:** Không phải bài toán optimization. Section 6 trong template không áp dụng trực tiếp.
>
> Quyết định tương đương: **Lựa chọn template/style cho từng platform**.

### 6.1 Logic chọn style

| Bước                       | Nội dung                                                                              | As-Is             | To-Be                                          |
| -------------------------- | ------------------------------------------------------------------------------------- | ----------------- | ---------------------------------------------- |
| 6.1.1 Identify platform    | HR chọn platform                                                                      | Manual            | Manual (HR chọn)                               |
| 6.1.2 Apply template       | Chọn template phù hợp platform (FB: emoji + ngắn; LinkedIn: chuyên nghiệp + dài)       | HR tự nhớ        | Auto theo platform                             |
| 6.1.3 Inject brand voice   | Thêm tone NOIS                                                                        | HR cảm tính       | Theo guideline đã train                         |
| 6.1.4 Optimize             | Hashtag, length, CTA                                                                  | HR ước lượng      | Auto theo best practice                         |

### 6.2 Tiêu chí chất lượng bài đăng (đề xuất — CHỜ HR XÁC NHẬN)

| #   | Tiêu chí                | Mô tả                                                                 |
| --- | ----------------------- | --------------------------------------------------------------------- |
| 1   | Đúng brand voice        | Tone NOIS đồng nhất với brand guideline                               |
| 2   | Đầy đủ thông tin        | Vị trí, yêu cầu chính, benefits, deadline, contact                    |
| 3   | Phù hợp platform        | Length, format, hashtag tương thích platform                           |
| 4   | CTA rõ ràng             | "Apply now", link ứng tuyển                                            |
| 5   | Không có typo           | Pre-check spell                                                        |

### 6.3 Tiêu chí bổ sung (Suggested)

| #   | Tiêu chí                                | Ý nghĩa                                                                                          | Áp dụng? |
| --- | --------------------------------------- | ------------------------------------------------------------------------------------------------ | -------- |
| 1   | **A/B test variants**                   | Sinh 2-3 phiên bản, HR chọn / track engagement                                                   | [ ]      |
| 2   | **SEO/keyword optimization**            | Đảm bảo keyword vị trí xuất hiện đúng cho platform algorithm                                     | [ ]      |
| 3   | **Image generation**                    | Tự sinh ảnh banner phù hợp                                                                       | [ ]      |
| 4   | **Multi-language**                      | Tiếng Anh cho expat / global posting                                                             | [ ]      |
| 5   | **Compliance check**                    | Tránh ngôn ngữ phân biệt (giới tính, tuổi, tôn giáo)                                             | [ ]      |
| 6   | **Best time to post**                   | Đề xuất giờ đăng dựa trên engagement lịch sử                                                     | [ ]      |
| 7   | **Cross-post sync**                     | Đảm bảo các platform được đăng cùng giờ                                                          | [ ]      |

---

## 7. Business Rules

| #     | Rule                              | Mô tả chi tiết                                                                       | Áp dụng khi              |
| ----- | --------------------------------- | ------------------------------------------------------------------------------------ | ------------------------ |
| BR-1  | [CHỜ HR XÁC NHẬN]                 | Quy trình approval trước khi đăng                                                    | Mọi bài đăng             |
| BR-2  | [CHỜ HR XÁC NHẬN]                 | Brand voice/tone bắt buộc                                                            | Mọi bài đăng             |
| BR-3  | [CHỜ HR XÁC NHẬN]                 | Hashtag chuẩn NOIS                                                                   | Mọi bài đăng             |
| BR-4  | [CHỜ HR XÁC NHẬN]                 | Compliance — không phân biệt giới tính/tuổi/tôn giáo                                 | Mọi bài đăng             |
| BR-5  | [CHỜ HR XÁC NHẬN]                 | Bài đăng phải có deadline                                                            | Mọi bài đăng             |
| BR-6  | [CHỜ HR XÁC NHẬN]                 | Ai có quyền publish (HR Recruiter? HR Manager?)                                      | Khi đăng                 |
| BR-7  | [CHỜ HR XÁC NHẬN]                 | Re-post policy (sau bao lâu được đăng lại bài cũ?)                                   | Khi re-post              |

---

## 8. Validation & Constraints

| #    | Rule                                    | Mô tả                                                            | Xử lý khi vi phạm     |
| ---- | --------------------------------------- | ---------------------------------------------------------------- | --------------------- |
| V-1  | JD đầy đủ                               | Title, requirements, benefits phải có                            | Hỏi HR bổ sung        |
| V-2  | Platform credential hợp lệ              | Token chưa expired, scope đủ                                     | Re-auth               |
| V-3  | Length theo platform                    | FB caption < N chars, LinkedIn < M chars                         | Trim hoặc cảnh báo HR |
| V-4  | No prohibited language                  | Compliance check                                                 | Block đăng + cảnh báo |
| V-5  | Spell check                             | Pre-check tiếng Việt                                             | Highlight cho HR sửa  |
| V-6  | Image size theo platform                | Nếu có ảnh                                                        | Resize hoặc cảnh báo  |
| V-7  | [CHỜ HR XÁC NHẬN approval workflow]     | -                                                                | -                     |

---

## 9. UI/UX

### 9.1 Giao diện

- **Kênh:** [CHỜ XÁC NHẬN: web app, Teams, Slack?]
- **Layout:** Form upload JD + chọn platform → preview draft cho từng platform → edit inline → publish/save
- **Multi-platform side-by-side preview:** giúp HR so sánh nhanh

### 9.2 Trải nghiệm

- **Time-to-draft target:** < 30 giây từ upload JD đến có draft đầu tiên
- **Edit inline:** không phải copy-paste sang công cụ khác
- **Version history:** xem các phiên bản đã sinh, undo/redo
- **Schedule post:** đặt giờ đăng

### 9.3 Hiển thị kết quả

| Tên trường              | Mô tả                                            | Rule                              |
| ----------------------- | ------------------------------------------------ | --------------------------------- |
| Platform                | Tên platform (FB/LinkedIn/...)                   | -                                 |
| Draft content           | Nội dung bài đăng                                | Editable                          |
| Hashtag suggestions     | Hashtag đề xuất                                  | Click để toggle                    |
| Image preview           | Nếu có ảnh                                        | -                                 |
| Status                  | Draft / Scheduled / Published / Failed           | Color coded                       |
| Engagement (sau khi đăng) | Likes, shares, comments, applies                | [CHỜ XÁC NHẬN có track không]     |

---

## 10. Dữ liệu đầu vào & đầu ra

### 10.1 Input

| Nguồn         | Trường              | Kiểu dữ liệu | Ghi chú                              |
| ------------- | ------------------- | ------------ | ------------------------------------ |
| HR upload     | JD file/text        | Word/PDF/text|                                      |
| HR config     | Platform list       | Array        | Multi-select                          |
| HR config     | Schedule            | DateTime     | Optional                              |
| HR config     | Hình ảnh            | Image        | Optional                              |

### 10.2 Output

| Loại                     | Trường                                                | Mô tả                              |
| ------------------------ | ----------------------------------------------------- | ---------------------------------- |
| Draft per platform       | platform, content, hashtags, image_url                | Hiển thị cho HR review             |
| Post result              | platform, post_url, post_id, status, error (nếu có)   | Sau khi publish                    |
| Metadata                 | job_id, vị trí, ngày đăng, platforms                  | Lưu DB để track                    |

---

## 11. Requirements

### 11.1 Functional Requirements

| ID    | Mô tả                                                                              | Ưu tiên     |
| ----- | ---------------------------------------------------------------------------------- | ----------- |
| FR-1  | Agent nhận JD (file/text) và chỉ định platform                                     | Must        |
| FR-2  | Agent extract thông tin chính từ JD                                                | Must        |
| FR-3  | Agent sinh draft bài đăng tối ưu cho từng platform                                 | Must        |
| FR-4  | HR có thể edit inline                                                              | Must        |
| FR-5  | Agent áp dụng brand voice / tone từ guideline                                      | Must        |
| FR-6  | Agent flag compliance issues (ngôn ngữ phân biệt)                                  | Must        |
| FR-7  | Agent đăng bài qua API (nếu enable)                                                | [CHỜ HR XÁC NHẬN auto-post] |
| FR-8  | Agent schedule post                                                                | Should      |
| FR-9  | Agent track metadata (URL, engagement)                                             | Should      |
| FR-10 | Agent sinh image banner (nếu request)                                              | Could       |
| FR-11 | A/B variants                                                                        | Could       |

### 11.2 Non-Functional Requirements

| ID    | Category        | Mô tả                                          | Target                                  |
| ----- | --------------- | ---------------------------------------------- | --------------------------------------- |
| NFR-1 | Performance     | Time to first draft                            | < 30 giây                               |
| NFR-2 | Performance     | Publish per platform                           | < 1 phút                                |
| NFR-3 | Security        | Lưu credential platform an toàn                | Vault/secret manager                    |
| NFR-4 | Security        | Audit log mọi bài đăng                         | Bắt buộc                                |
| NFR-5 | Reliability     | Uptime                                         | > 99% giờ làm việc                      |
| NFR-6 | Compliance      | Không đăng nội dung vi phạm policy platform     | Pre-check                               |

---

## 12. Xử lý lỗi & Ngoại lệ

| #   | Tình huống                          | Mô tả                                                    | Cách xử lý                                                    |
| --- | ----------------------------------- | -------------------------------------------------------- | ------------------------------------------------------------- |
| E-1 | JD thiếu thông tin                  | Không có deadline / requirements                         | Agent hỏi HR bổ sung                                          |
| E-2 | Token expired                       | API token hết hạn                                         | Trigger re-auth flow                                          |
| E-3 | Platform reject post                | Vi phạm policy, content sai format                        | Hiển thị lỗi + đề xuất sửa                                    |
| E-4 | Network/API down                    | Platform API không phản hồi                              | Save draft, retry sau                                         |
| E-5 | Compliance violation detect         | Ngôn ngữ phân biệt                                       | Block + alert HR                                              |
| E-6 | Image upload fail                   | Ảnh quá lớn / format sai                                  | Resize tự động hoặc hỏi HR                                    |

---

## 13. Test Cases

| TC ID  | Category           | Mô tả                                    | Điều kiện                          | Kết quả mong đợi                                |
| ------ | ------------------ | ---------------------------------------- | ---------------------------------- | ----------------------------------------------- |
| TC-01  | Happy path         | JD đầy đủ, 1 platform                    | JD valid, FB                       | Draft FB sinh đúng format                       |
| TC-02  | Multi-platform     | JD đầy đủ, 2 platform (FB + LinkedIn)    | -                                  | 2 draft tuỳ chỉnh từng platform                 |
| TC-03  | JD thiếu           | JD không có deadline                     | -                                  | Agent hỏi bổ sung                               |
| TC-04  | Brand voice        | JD ngôn ngữ formal                       | Brand voice = friendly             | Draft theo tone friendly                        |
| TC-05  | Compliance         | JD có "ưu tiên nam dưới 30"              | -                                  | Agent flag + đề xuất sửa                        |
| TC-06  | Platform reject    | Mock FB API trả error                    | -                                  | Hiển thị lỗi rõ ràng                            |
| TC-07  | Schedule           | HR set lịch đăng tương lai               | DateTime hợp lệ                    | Bài đăng đúng giờ                               |
| TC-08  | Token expired       | Token hết hạn                            | -                                  | Re-auth flow trigger                            |
| TC-09  | A/B variant         | HR request 2 phiên bản                   | Feature enabled                    | Sinh 2 draft khác phong cách                    |
| TC-10  | Image generation    | HR request banner                        | Feature enabled                    | Sinh ảnh đúng kích thước platform               |

---

## 14. Nỗ lực & KPIs

### 14.1 So sánh nỗ lực

| Mục                            | As-Is                | To-Be              | Giảm                     |
| ------------------------------ | -------------------- | ------------------ | ------------------------ |
| Soạn 1 bài đăng                | [CHỜ HR fill]        | < 10 phút (review) | [CHỜ tính %]             |
| Soạn N platform                | N x thời gian/bài    | Sinh đồng loạt     | [CHỜ]                    |
| Tuỳ chỉnh brand voice          | HR cảm tính          | Auto theo guideline | -                        |

### 14.2 KPIs đo lường

| KPI                                | Mô tả                                                    | Target                       |
| ---------------------------------- | -------------------------------------------------------- | ---------------------------- |
| Time-to-publish                    | Tổng thời gian từ JD → bài đăng live                     | < 15 phút                    |
| HR satisfaction                    | Survey                                                    | [CHỜ HR set]                 |
| Engagement rate (FB/LinkedIn)      | Likes/shares/comments per post                            | [CHỜ baseline]               |
| Application rate                   | Số applies / số views                                    | [CHỜ baseline]               |
| Compliance pass rate               | % bài đăng pass compliance check ngay lần đầu             | > 95%                        |

### 14.3 Success Criteria

- Agent deploy thành công, HR sử dụng cho ít nhất [N] vị trí trong tháng đầu
- Time-to-publish giảm ít nhất 50% so với baseline
- Brand voice nhất quán giữa các bài đăng
- Compliance violations = 0
- HR Recruiter feedback tích cực

---

## 15. Phụ lục

### 15.1 Glossary

| Thuật ngữ        | Định nghĩa                                                              |
| ---------------- | ----------------------------------------------------------------------- |
| JD               | Job Description — mô tả công việc                                       |
| Platform         | Nền tảng đăng tin (Facebook, LinkedIn, TopCV...)                        |
| Draft            | Bản nháp bài đăng trước khi publish                                     |
| CTA              | Call-to-Action (Apply now, Submit CV...)                                |
| Brand voice      | Phong cách ngôn ngữ đặc trưng của thương hiệu                           |

### 15.2 Related Use Cases

- UC-RC-02: Recruitment — Sàng lọc CV (cùng nhóm Recruitment Agent)

### 15.3 Tài liệu tham chiếu

- Brand guideline NOIS: [CHỜ Marketing/HR cung cấp]
- Facebook Graph API: https://developers.facebook.com/docs/graph-api
- LinkedIn Marketing API: https://learn.microsoft.com/en-us/linkedin/marketing/

### 15.4 Ví dụ tính toán chi tiết

**Scenario:** [CHỜ HR XÁC NHẬN — sau khi có quy trình hiện tại, sẽ viết ví dụ end-to-end]

---

## Open Questions tổng hợp

> Các câu hỏi quan trọng cần HR trả lời trước khi spec hoàn thiện. Khuyến nghị tổng hợp vào buổi họp 15-30 phút với HR.

### Quy trình hiện tại
- [ ] Ai viết JD ban đầu? Hiring Manager hay HR?
- [ ] Template JD có sẵn không? Lấy từ đâu?
- [ ] HR viết caption/bài đăng dựa trên gì? Có template/guideline không?
- [ ] Bài thường đăng ở những nền tảng nào? (Facebook page nào? LinkedIn account công ty?)
- [ ] Có cần ai review trước khi đăng không? Approval workflow?
- [ ] Lịch đăng thế nào (cùng lúc / tuần tự / theo schedule)?

### Vấn đề & kỳ vọng
- [ ] Vấn đề lớn nhất hiện tại là gì? (Chậm, lặp tay, thiếu nhất quán, không tối ưu engagement?)
- [ ] Kỳ vọng output: agent tự đăng hay chỉ soạn draft cho HR review?
- [ ] Kỳ vọng giảm thời gian/effort cụ thể bao nhiêu %?

### Tracking & analytics
- [ ] Có cần track hiệu quả bài đăng (số applies, views, engagement) không?
- [ ] Tracking dùng tool gì hiện tại?
- [ ] Cần report định kỳ không?

### Tích hợp kỹ thuật
- [ ] Credentials platform (Facebook page admin, LinkedIn company page admin) — IT đã có chưa?
- [ ] Brand guideline / tone-of-voice đã document chưa?
- [ ] Hashtag chuẩn NOIS?
- [ ] Có cần multi-language (tiếng Anh) không?
- [ ] Có cần sinh ảnh banner không? Nếu có, brand color/font?

### Compliance & approval
- [ ] Quy định pháp lý về tuyển dụng tại VN — agent cần check những gì?
- [ ] Approval workflow trước khi publish?
- [ ] Re-post policy?