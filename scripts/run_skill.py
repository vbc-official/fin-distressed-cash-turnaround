#!/usr/bin/env python3
"""Python runner and input validator for fin-distressed-cash-turnaround."""

import argparse
import json
import sys
from pathlib import Path
from typing import Any, Dict, List

SKILL_SPEC: Dict[str, Any] = json.loads(r"""{
  "id": "247",
  "slug": "fin-distressed-cash-turnaround",
  "title": "Kế hoạch tái cấu trúc dòng tiền khẩn cấp khi doanh nghiệp hụt thanh khoản",
  "description": "Xây dựng kế hoạch hành động khẩn cấp (Turnaround & Liquidity Rescue Plan) trong 30-90 ngày khi doanh nghiệp rơi vào khủng hoảng dòng tiền, có nguy cơ mất khả năng thanh toán lương, thuế và nợ đến hạn.",
  "category": "Tài chính Doanh nghiệp, Dòng tiền & Gọi vốn",
  "language": "vi",
  "nd30Compliant": false,
  "inputsRequired": [
    {
      "field": "Báo cáo tiền mặt hàng ngày (Daily Cash)",
      "detail": "Tiền thực có từng tài khoản, các khoản thu chắc chắn về trong 14-30 ngày tới."
    },
    {
      "field": "Danh sách toàn bộ chủ nợ & Lịch đến hạn",
      "detail": "Ngân hàng (gốc/lãi), Nhà cung cấp, Thuế/BHXH, Tiền thuê mặt bằng, Lương nhân viên."
    },
    {
      "field": "Tài sản có thể thanh lý nhanh",
      "detail": "Hàng tồn kho chậm luân chuyển, máy móc không dùng tới, khoản phải thu quá hạn, tài sản đầu tư ngoài ngành."
    },
    {
      "field": "Cơ cấu định phí hàng tháng",
      "detail": "Chi tiết các khoản định phí để xác định mức cắt giảm khẩn cấp (Emergency Burn Cut)."
    }
  ],
  "workflowSteps": [
    {
      "stepTitle": "Kích hoạt Cash War Room và đóng băng toàn bộ chi tiêu tùy chọn",
      "actions": [
        "Chuyển từ kiểm soát dòng tiền theo tháng sang kiểm soát hàng ngày (Daily Cash Tracker) và lập dự báo 13 tuần khẩn cấp.",
        "Tạm dừng ngay 100% các khoản chi CapEx mới, tuyển dụng mới, marketing dài hạn và các khoản chi chưa cấp bách; mọi lệnh chi phải qua 1 đầu mối CEO/CFO."
      ]
    },
    {
      "stepTitle": "Tạo tiền mặt nhanh trong 30 ngày (Quick Cash Generation)",
      "actions": [
        "Xả hàng tồn kho chậm luân chuyển (Inventory Liquidation) bằng chương trình chiết khấu thu tiền mặt ngay để chuyển hàng thành tiền.",
        "Đôn đốc thu hồi công nợ phải thu (AR) trọng điểm bằng cách đề xuất chiết khấu thanh toán sớm hoặc cấn trừ công nợ; thanh lý tài sản không cốt lõi."
      ]
    },
    {
      "stepTitle": "Tái cơ cấu lịch trả nợ với Ngân hàng và Nhà cung cấp (Standstill & Restructuring)",
      "actions": [
        "Chủ động làm việc với ngân hàng trước khi nợ quá hạn: trình bày phương án phục hồi dòng tiền, xin cơ cấu lại kỳ hạn trả gốc, ân hạn gốc hoặc giảm lãi suất.",
        "Phân loại nhà cung cấp: giữ thanh toán đúng hạn cho NCC sống còn, đàm phán giãn nợ/trả góp từng phần (Payment Plan) với các NCC còn lại dựa trên nguyên tắc minh bạch."
      ]
    },
    {
      "stepTitle": "Cắt giảm sâu định phí vận hành và tối ưu nhân sự đúng luật",
      "actions": [
        "Đàm phán giảm/hoãn tiền thuê mặt bằng, đóng cửa các chi nhánh/cửa hàng có biên đóng góp âm không thể cứu vãn.",
        "Triển khai gói tối ưu quỹ lương (giảm giờ làm, tạm hoãn hợp đồng hoặc cắt giảm nhân sự dư thừa) tuân thủ đúng trình tự Bộ luật Lao động 2019."
      ]
    },
    {
      "stepTitle": "Huy động vốn cầu nối (Bridge Financing) và theo dõi phục hồi",
      "actions": [
        "Xem xét huy động vốn vay cổ đông/thành viên góp thêm hoặc gọi vốn chiến lược ngắn hạn nếu mô hình kinh doanh cốt lõi vẫn có lãi gộp dương.",
        "Họp War Room 2 lần/tuần để rà soát tiến độ thu tiền, cắt chi và tuân thủ cam kết trả nợ đã đàm phán."
      ]
    }
  ],
  "rules": [
    "Triage (Phân loại cấp cứu) chi tiêu: (1) Sống còn (Lương cốt lõi, điện nước, NCC đầu vào thiết yếu) -> (2) Tuân thủ (Thuế, BHXH, Ngân hàng đang đàm phán) -> (3) Tạm hoãn/Đóng băng.",
    "Điểm hòa vốn tiền mặt (Cash Break-Even) = Định phí chi bằng tiền mặt (bỏ khấu hao) / Tỷ lệ Biên đóng góp.",
    "Nguyên tắc đàm phán chủ nợ: Chủ động minh bạch trước khi vỡ nợ tốt hơn gấp nhiều lần so với im lặng trốn tránh."
  ],
  "pitfalls": [
    "Im lặng không thông báo cho ngân hàng và nhà cung cấp khi sắp trễ hạn, dẫn đến bị khóa tài khoản, siết nợ hoặc kiện tụng tập thể.",
    "Dùng toàn bộ tiền mặt còn lại trả cho một chủ nợ đòi gắt nhất mà bỏ mặc tiền lương nhân viên cốt lõi và nguyên liệu sản xuất đơn hàng đang chạy.",
    "Chậm trễ cắt bỏ các mảng kinh doanh hoặc chi nhánh đang đốt tiền vì tiếc chi phí đã đầu tư (Sunk Cost Fallacy)."
  ],
  "checklist": [
    "Kế hoạch giải cứu thanh khoản 30-60-90 ngày (Turnaround Action Plan).",
    "Bảng theo dõi dòng tiền hàng ngày (Daily Cash Tracker) và Dự báo 13 tuần khẩn cấp.",
    "Danh mục tài sản/tồn kho thanh lý thu tiền nhanh và Mục tiêu thu hồi AR.",
    "Bộ hồ sơ đề nghị cơ cấu nợ gửi ngân hàng và Lịch trả nợ đàm phán lại với nhà cung cấp."
  ]
}""")


def build_template() -> Dict[str, str]:
    """Create starter JSON keyed by every required field."""
    return {item["field"]: "" for item in SKILL_SPEC["inputsRequired"]}


def validate_payload(payload: Dict[str, Any]) -> Dict[str, Any]:
    """Validate input JSON against required fields."""
    missing: List[str] = []
    present: List[str] = []
    for item in SKILL_SPEC["inputsRequired"]:
        field = item["field"]
        val = payload.get(field)
        if val is None or (isinstance(val, str) and not val.strip()):
            missing.append(field)
        else:
            present.append(field)
    total = len(SKILL_SPEC["inputsRequired"])
    score = round((len(present) / total) * 100, 1) if total else 100.0
    return {
        "skill": SKILL_SPEC["slug"],
        "ready": len(missing) == 0,
        "readinessPercent": score,
        "presentFields": present,
        "missingFields": missing,
    }


def render_runbook(payload: Dict[str, Any]) -> str:
    """Render structured Markdown runbook from supplied inputs."""
    lines = [
        f"# Runbook: [{SKILL_SPEC['id']}] {SKILL_SPEC['title']}",
        f"- Category: {SKILL_SPEC['category']}",
        "",
        "## Provided Inputs",
    ]
    for item in SKILL_SPEC["inputsRequired"]:
        field = item["field"]
        lines.append(f"- **{field}**: {payload.get(field, '<missing>')}")
    lines.append("")
    lines.append("## Workflow Steps")
    for idx, step in enumerate(SKILL_SPEC["workflowSteps"], start=1):
        lines.append(f"{idx}. **{step['stepTitle']}**")
        for act in step["actions"]:
            lines.append(f"   - {act}")
    lines.append("")
    lines.append("## Checklist")
    for chk in SKILL_SPEC["checklist"]:
        lines.append(f"- [ ] {chk}")
    return "\n".join(lines)


def main() -> int:
    parser = argparse.ArgumentParser(description=f"Runner for {SKILL_SPEC['slug']}")
    parser.add_argument("--info", action="store_true")
    parser.add_argument("--checklist", action="store_true")
    parser.add_argument("--template", metavar="FILE")
    parser.add_argument("--validate", metavar="FILE")
    parser.add_argument("--runbook", metavar="FILE")
    args = parser.parse_args()

    if args.template:
        out_path = Path(args.template)
        out_path.write_text(json.dumps(build_template(), indent=2, ensure_ascii=False) + "\n", encoding="utf-8")
        print(f"Wrote starter input template to {out_path}")
        return 0
    if args.validate:
        data = json.loads(Path(args.validate).read_text(encoding="utf-8"))
        report = validate_payload(data)
        print(json.dumps(report, indent=2, ensure_ascii=False))
        return 0 if report["ready"] else 2
    if args.runbook:
        data = json.loads(Path(args.runbook).read_text(encoding="utf-8"))
        print(render_runbook(data))
        return 0
    if args.checklist:
        for idx, chk in enumerate(SKILL_SPEC["checklist"], start=1):
            print(f"{idx}. [ ] {chk}")
        return 0

    print(json.dumps({
        "id": SKILL_SPEC["id"],
        "slug": SKILL_SPEC["slug"],
        "title": SKILL_SPEC["title"],
        "category": SKILL_SPEC["category"],
        "requiredInputCount": len(SKILL_SPEC["inputsRequired"]),
        "workflowStepCount": len(SKILL_SPEC["workflowSteps"]),
    }, indent=2, ensure_ascii=False))
    return 0


if __name__ == "__main__":
    sys.exit(main())
