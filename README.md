# Kế hoạch tái cấu trúc dòng tiền khẩn cấp khi doanh nghiệp hụt thanh khoản

> **Nhóm chuyên môn:** Tài chính Doanh nghiệp, Dòng tiền & Gọi vốn | **Kho độc lập:** `vbc-official/fin-distressed-cash-turnaround` | **Giấy phép:** MIT

Xây dựng kế hoạch hành động khẩn cấp (Turnaround & Liquidity Rescue Plan) trong 30-90 ngày khi doanh nghiệp rơi vào khủng hoảng dòng tiền, có nguy cơ mất khả năng thanh toán lương, thuế và nợ đến hạn.

---

## 1. Chức năng cốt lõi của Skill

Skill này giúp AI Agent và người dùng thực hiện trọn vẹn nghiệp vụ **Kế hoạch tái cấu trúc dòng tiền khẩn cấp khi doanh nghiệp hụt thanh khoản** theo quy trình chuẩn hóa:
1. **Kiểm tra & thu thập đủ đầu vào bắt buộc:** Tự động rà soát 4 trường dữ liệu đầu vào trước khi xử lý.
2. **Thực thi theo quy trình 5 bước chuẩn:** Dẫn dắt từng bước từ phân tích điều kiện, áp dụng căn cứ pháp lý đến hoàn thiện hồ sơ/kết quả đầu ra.
3. **Kiểm soát rủi ro & nghiệm thu:** Áp dụng các quy tắc kiểm soát bắt buộc, cảnh báo lỗi thường gặp và xuất checklist nghiệm thu 4 điểm.

## 2. Khi nào kích hoạt & Câu lệnh gọi mẫu

- Số dư tiền mặt và hạn mức vay đã cạn kiệt, doanh nghiệp không đủ tiền trả lương kỳ tới hoặc bị ngân hàng chuyển nhóm nợ.
- Doanh thu sụt giảm đột ngột (mất khách hàng lớn, đứt gãy thị trường) trong khi định phí và áp lực trả nợ vay vẫn đè nặng.
- Cần thành lập 'Phòng chiến tranh tiền mặt' (Cash War Room) để cứu thanh khoản và đàm phán giãn nợ.

**Ví dụ câu lệnh gọi AI Agent (Prompt mẫu):**
- *"Áp dụng skill `fin-distressed-cash-turnaround` để thực hiện: Kế hoạch tái cấu trúc dòng tiền khẩn cấp khi doanh nghiệp hụt thanh khoản."*
- *"Kiểm tra dữ liệu đầu vào và lập checklist nghiệm thu cho nghiệp vụ Kế hoạch tái cấu trúc dòng tiền khẩn cấp khi doanh nghiệp hụt thanh khoản."*
- *"Hướng dẫn chi tiết từng bước và cảnh báo lỗi thường gặp khi làm Kế hoạch tái cấu trúc dòng tiền khẩn cấp khi doanh nghiệp hụt thanh khoản."*

## 3. Căn cứ pháp lý & Chuẩn nghiệp vụ

- Thông tư 02/2023/TT-NHNN và Thông tư 06/2024/TT-NHNN (hoặc các chính sách cơ cấu lại thời hạn trả nợ của NHNN) và quy định phân loại nợ ngân hàng.
- Luật Phá sản 2014 (nhận diện ngưỡng mất khả năng thanh toán 3 tháng kể từ ngày đến hạn để chủ động phục hồi trước khi mất kiểm soát).
- Bộ luật Lao động 2019 (các phương án tạm hoãn HĐLĐ, thỏa thuận giảm giờ làm/lương hoặc cho thôi việc do thay đổi cơ cấu theo đúng pháp luật).

## 4. Dữ liệu đầu vào cần chuẩn bị

| Trường dữ liệu | Mô tả & Yêu cầu cụ thể |
| :--- | :--- |
| **Báo cáo tiền mặt hàng ngày (Daily Cash)** | Tiền thực có từng tài khoản, các khoản thu chắc chắn về trong 14-30 ngày tới. |
| **Danh sách toàn bộ chủ nợ & Lịch đến hạn** | Ngân hàng (gốc/lãi), Nhà cung cấp, Thuế/BHXH, Tiền thuê mặt bằng, Lương nhân viên. |
| **Tài sản có thể thanh lý nhanh** | Hàng tồn kho chậm luân chuyển, máy móc không dùng tới, khoản phải thu quá hạn, tài sản đầu tư ngoài ngành. |
| **Cơ cấu định phí hàng tháng** | Chi tiết các khoản định phí để xác định mức cắt giảm khẩn cấp (Emergency Burn Cut). |

**Mẫu JSON đầu vào (`input.json`):**
```json
{
  "Báo cáo tiền mặt hàng ngày (Daily Cash)": "<Tiền thực có từng tài khoản, các khoản thu chắc >",
  "Danh sách toàn bộ chủ nợ & Lịch đến hạn": "<Ngân hàng (gốc/lãi), Nhà cung cấp, Thuế/BHXH, Ti>",
  "Tài sản có thể thanh lý nhanh": "<Hàng tồn kho chậm luân chuyển, máy móc không dùn>",
  "Cơ cấu định phí hàng tháng": "<Chi tiết các khoản định phí để xác định mức cắt >"
}
```

## 5. Quy trình thực hiện chi tiết từng bước

### Bước 1: Kích hoạt Cash War Room và đóng băng toàn bộ chi tiêu tùy chọn
  - Chuyển từ kiểm soát dòng tiền theo tháng sang kiểm soát hàng ngày (Daily Cash Tracker) và lập dự báo 13 tuần khẩn cấp.
  - Tạm dừng ngay 100% các khoản chi CapEx mới, tuyển dụng mới, marketing dài hạn và các khoản chi chưa cấp bách; mọi lệnh chi phải qua 1 đầu mối CEO/CFO.

### Bước 2: Tạo tiền mặt nhanh trong 30 ngày (Quick Cash Generation)
  - Xả hàng tồn kho chậm luân chuyển (Inventory Liquidation) bằng chương trình chiết khấu thu tiền mặt ngay để chuyển hàng thành tiền.
  - Đôn đốc thu hồi công nợ phải thu (AR) trọng điểm bằng cách đề xuất chiết khấu thanh toán sớm hoặc cấn trừ công nợ; thanh lý tài sản không cốt lõi.

### Bước 3: Tái cơ cấu lịch trả nợ với Ngân hàng và Nhà cung cấp (Standstill & Restructuring)
  - Chủ động làm việc với ngân hàng trước khi nợ quá hạn: trình bày phương án phục hồi dòng tiền, xin cơ cấu lại kỳ hạn trả gốc, ân hạn gốc hoặc giảm lãi suất.
  - Phân loại nhà cung cấp: giữ thanh toán đúng hạn cho NCC sống còn, đàm phán giãn nợ/trả góp từng phần (Payment Plan) với các NCC còn lại dựa trên nguyên tắc minh bạch.

### Bước 4: Cắt giảm sâu định phí vận hành và tối ưu nhân sự đúng luật
  - Đàm phán giảm/hoãn tiền thuê mặt bằng, đóng cửa các chi nhánh/cửa hàng có biên đóng góp âm không thể cứu vãn.
  - Triển khai gói tối ưu quỹ lương (giảm giờ làm, tạm hoãn hợp đồng hoặc cắt giảm nhân sự dư thừa) tuân thủ đúng trình tự Bộ luật Lao động 2019.

### Bước 5: Huy động vốn cầu nối (Bridge Financing) và theo dõi phục hồi
  - Xem xét huy động vốn vay cổ đông/thành viên góp thêm hoặc gọi vốn chiến lược ngắn hạn nếu mô hình kinh doanh cốt lõi vẫn có lãi gộp dương.
  - Họp War Room 2 lần/tuần để rà soát tiến độ thu tiền, cắt chi và tuân thủ cam kết trả nợ đã đàm phán.

## 6. Công thức, Định mức & Quy tắc kiểm soát

- Triage (Phân loại cấp cứu) chi tiêu: (1) Sống còn (Lương cốt lõi, điện nước, NCC đầu vào thiết yếu) -> (2) Tuân thủ (Thuế, BHXH, Ngân hàng đang đàm phán) -> (3) Tạm hoãn/Đóng băng.
- Điểm hòa vốn tiền mặt (Cash Break-Even) = Định phí chi bằng tiền mặt (bỏ khấu hao) / Tỷ lệ Biên đóng góp.
- Nguyên tắc đàm phán chủ nợ: Chủ động minh bạch trước khi vỡ nợ tốt hơn gấp nhiều lần so với im lặng trốn tránh.

## 7. Lỗi thường gặp & Checklist nghiệm thu

### Lỗi thực tế cần tránh
- [!] Im lặng không thông báo cho ngân hàng và nhà cung cấp khi sắp trễ hạn, dẫn đến bị khóa tài khoản, siết nợ hoặc kiện tụng tập thể.
- [!] Dùng toàn bộ tiền mặt còn lại trả cho một chủ nợ đòi gắt nhất mà bỏ mặc tiền lương nhân viên cốt lõi và nguyên liệu sản xuất đơn hàng đang chạy.
- [!] Chậm trễ cắt bỏ các mảng kinh doanh hoặc chi nhánh đang đốt tiền vì tiếc chi phí đã đầu tư (Sunk Cost Fallacy).

### Checklist đầu ra bắt buộc
- [ ] Kế hoạch giải cứu thanh khoản 30-60-90 ngày (Turnaround Action Plan).
- [ ] Bảng theo dõi dòng tiền hàng ngày (Daily Cash Tracker) và Dự báo 13 tuần khẩn cấp.
- [ ] Danh mục tài sản/tồn kho thanh lý thu tiền nhanh và Mục tiêu thu hồi AR.
- [ ] Bộ hồ sơ đề nghị cơ cấu nợ gửi ngân hàng và Lịch trả nợ đàm phán lại với nhà cung cấp.

## 8. Hướng dẫn Cài đặt & Cấu trúc Kho

### Cài đặt trực tiếp vào dự án / công cụ AI
```bash
git clone https://github.com/vbc-official/fin-distressed-cash-turnaround.git
```

- **Antigravity Plugin:** chép thư mục này vào `%USERPROFILE%\.gemini\config\plugins\fin-distressed-cash-turnaround` (Windows) hoặc `~/.gemini/config/plugins/fin-distressed-cash-turnaround` (macOS/Linux).
- **Standalone Skill (Antigravity / Claude Code / Codex / Cursor / Gemini CLI):** chép `skills/fin-distressed-cash-turnaround/` vào `.agents/skills/fin-distressed-cash-turnaround` hoặc `.claude/skills/fin-distressed-cash-turnaround`.

### Cấu trúc tệp trong Repository
```text
fin-distressed-cash-turnaround/
├── SKILL.md                              # Hướng dẫn chuẩn cho AI Agent (YAML + 6 mục)
├── skills/fin-distressed-cash-turnaround/SKILL.md         # Bản tương thích Plugin/Agents
├── plugin.json                           # Metadata Antigravity Plugin
├── README.md                             # Tài liệu hướng dẫn đầy đủ
└── assets/icon.svg
```

## Giấy phép

MIT License - Copyright (c) 2026 Vietnam Enterprise Community Development Co., Ltd. (VBC).
