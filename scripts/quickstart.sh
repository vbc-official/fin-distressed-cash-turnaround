#!/usr/bin/env bash
set -euo pipefail

SKILL_ID="247"
SKILL_SLUG="fin-distressed-cash-turnaround"
REPO_URL="https://github.com/vbc-official/fin-distressed-cash-turnaround.git"
SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"

show_help() {
  cat <<EOF
Usage: bash scripts/quickstart.sh [--info | --inputs | --checklist | --template FILE | --validate FILE | --install DIR]
Skill: [${SKILL_ID}] ${SKILL_SLUG}
EOF
}

show_info() {
  printf 'Skill ID: %s\n' "${SKILL_ID}"
  printf 'Slug:     %s\n' "${SKILL_SLUG}"
  printf 'Repo:     %s\n' "${REPO_URL}"
}

show_inputs() {
  printf 'Required inputs for %s:\n' "${SKILL_SLUG}"
  printf '  - %s: %s\n' "Báo cáo tiền mặt hàng ngày (Daily Cash)" "Tiền thực có từng tài khoản, các khoản thu chắc chắn về trong 14-30 ngày tới."
  printf '  - %s: %s\n' "Danh sách toàn bộ chủ nợ & Lịch đến hạn" "Ngân hàng (gốc/lãi), Nhà cung cấp, Thuế/BHXH, Tiền thuê mặt bằng, Lương nhân viên."
  printf '  - %s: %s\n' "Tài sản có thể thanh lý nhanh" "Hàng tồn kho chậm luân chuyển, máy móc không dùng tới, khoản phải thu quá hạn, tài sản đầu tư ngoài ngành."
  printf '  - %s: %s\n' "Cơ cấu định phí hàng tháng" "Chi tiết các khoản định phí để xác định mức cắt giảm khẩn cấp (Emergency Burn Cut)."
}

show_checklist() {
  printf 'Verification checklist for %s:\n' "${SKILL_SLUG}"
  printf '%s\n' "1. [ ] Kế hoạch giải cứu thanh khoản 30-60-90 ngày (Turnaround Action Plan)."
  printf '%s\n' "2. [ ] Bảng theo dõi dòng tiền hàng ngày (Daily Cash Tracker) và Dự báo 13 tuần khẩn cấp."
  printf '%s\n' "3. [ ] Danh mục tài sản/tồn kho thanh lý thu tiền nhanh và Mục tiêu thu hồi AR."
  printf '%s\n' "4. [ ] Bộ hồ sơ đề nghị cơ cấu nợ gửi ngân hàng và Lịch trả nợ đàm phán lại với nhà cung cấp."
}

MODE="${1:---info}"
case "${MODE}" in
  --help|-h) show_help ;;
  --info) show_info ;;
  --inputs) show_inputs ;;
  --checklist) show_checklist ;;
  --template)
    OUT_FILE="${2:-input-template.json}"
    if command -v python >/dev/null 2>&1; then python "${SCRIPT_DIR}/run_skill.py" --template "${OUT_FILE}"; else node "${SCRIPT_DIR}/validate_skill.js" --template "${OUT_FILE}"; fi
    ;;
  --validate)
    IN_FILE="${2:?Missing input JSON file path}"
    if command -v python >/dev/null 2>&1; then python "${SCRIPT_DIR}/run_skill.py" --validate "${IN_FILE}"; else node "${SCRIPT_DIR}/validate_skill.js" --validate "${IN_FILE}"; fi
    ;;
  --install)
    TARGET_DIR="${2:-.agents/skills/${SKILL_SLUG}}"
    git clone "${REPO_URL}" "${TARGET_DIR}"
    ;;
  *)
    show_help
    exit 1
    ;;
esac
