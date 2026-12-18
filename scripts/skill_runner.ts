import fs from "node:fs";
import path from "node:path";

export interface SkillInputSpec {
  field: string;
  detail: string;
}

export interface WorkflowStepSpec {
  stepTitle: string;
  actions: string[];
}

export interface SkillSpecification {
  id: string;
  slug: string;
  title: string;
  description: string;
  category: string;
  language: string;
  inputsRequired: SkillInputSpec[];
  workflowSteps: WorkflowStepSpec[];
  rules: string[];
  pitfalls: string[];
  checklist: string[];
}

export interface ValidationSummary {
  slug: string;
  ready: boolean;
  readinessPercent: number;
  presentFields: string[];
  missingFields: string[];
}

export const SKILL_SPEC: SkillSpecification = {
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
};

export function createInputTemplate(): Record<string, string> {
  const template: Record<string, string> = {};
  for (const item of SKILL_SPEC.inputsRequired) {
    template[item.field] = "";
  }
  return template;
}

export function validateSkillInput(payload: Record<string, unknown>): ValidationSummary {
  const presentFields: string[] = [];
  const missingFields: string[] = [];
  for (const item of SKILL_SPEC.inputsRequired) {
    const raw = payload[item.field];
    const hasValue = raw !== undefined && raw !== null && String(raw).trim().length > 0;
    if (hasValue) presentFields.push(item.field);
    else missingFields.push(item.field);
  }
  const total = SKILL_SPEC.inputsRequired.length;
  const readinessPercent = total > 0 ? Math.round((presentFields.length / total) * 1000) / 10 : 100;
  return { slug: SKILL_SPEC.slug, ready: missingFields.length === 0, readinessPercent, presentFields, missingFields };
}

export function buildDetailedAuditReport(payload: Record<string, unknown>): string {
  const summary = validateSkillInput(payload);
  const lines: string[] = [
    `# Audit Report: [${SKILL_SPEC.id}] ${SKILL_SPEC.title}`,
    `- Ready: ${summary.ready}`,
    `- Readiness: ${summary.readinessPercent}%`,
    `- Missing: ${summary.missingFields.join(", ") || "None"}`,
    "",
    "## Workflow Steps",
  ];
  SKILL_SPEC.workflowSteps.forEach((step, idx) => {
    lines.push(`${idx + 1}. **${step.stepTitle}**`);
    step.actions.forEach((a) => lines.push(`   - ${a}`));
  });
  lines.push("", "## Guardrails");
  SKILL_SPEC.rules.forEach((r) => lines.push(`- ${r}`));
  return lines.join("\n");
}

function runCli(): void {
  const args = process.argv.slice(2);
  if (args.includes("--checklist")) {
    console.log(SKILL_SPEC.checklist.map((item, idx) => `${idx + 1}. [ ] ${item}`).join("\n"));
    return;
  }
  const tplIdx = args.indexOf("--template");
  if (tplIdx !== -1 && args[tplIdx + 1]) {
    const outPath = path.resolve(args[tplIdx + 1]);
    fs.writeFileSync(outPath, JSON.stringify(createInputTemplate(), null, 2) + "\n", "utf8");
    console.log("Wrote template:", outPath);
    return;
  }
  const valIdx = args.indexOf("--validate");
  if (valIdx !== -1 && args[valIdx + 1]) {
    const parsed = JSON.parse(fs.readFileSync(path.resolve(args[valIdx + 1]), "utf8")) as Record<string, unknown>;
    const result = validateSkillInput(parsed);
    console.log(JSON.stringify(result, null, 2));
    if (!result.ready) process.exitCode = 2;
    return;
  }
  console.log(JSON.stringify({
    id: SKILL_SPEC.id,
    slug: SKILL_SPEC.slug,
    title: SKILL_SPEC.title,
    category: SKILL_SPEC.category,
    inputs: SKILL_SPEC.inputsRequired.map((x) => x.field),
  }, null, 2));
}

if (process.argv[1] && process.argv[1].endsWith("skill_runner.ts")) {
  runCli();
}
