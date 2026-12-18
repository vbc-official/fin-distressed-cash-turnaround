<#
.SYNOPSIS
PowerShell runner for standalone skill repository fin-distressed-cash-turnaround.
#>
[CmdletBinding()]
param(
    [ValidateSet('Info', 'Checklist', 'Template', 'Validate', 'InstallLocal')]
    [string]$Mode = 'Info',
    [string]$Path = '',
    [string]$TargetDir = '.agents/skills/fin-distressed-cash-turnaround'
)

$ErrorActionPreference = 'Stop'
$SkillId = '247'
$SkillSlug = 'fin-distressed-cash-turnaround'
$RepoUrl = 'https://github.com/vbc-official/fin-distressed-cash-turnaround.git'

$RequiredInputs = @(
    @{ Field = 'Báo cáo tiền mặt hàng ngày (Daily Cash)'; Detail = 'Tiền thực có từng tài khoản, các khoản thu chắc chắn về trong 14-30 ngày tới.' },
    @{ Field = 'Danh sách toàn bộ chủ nợ & Lịch đến hạn'; Detail = 'Ngân hàng (gốc/lãi), Nhà cung cấp, Thuế/BHXH, Tiền thuê mặt bằng, Lương nhân viên.' },
    @{ Field = 'Tài sản có thể thanh lý nhanh'; Detail = 'Hàng tồn kho chậm luân chuyển, máy móc không dùng tới, khoản phải thu quá hạn, tài sản đầu tư ngoài ngành.' },
    @{ Field = 'Cơ cấu định phí hàng tháng'; Detail = 'Chi tiết các khoản định phí để xác định mức cắt giảm khẩn cấp (Emergency Burn Cut).' }
)
$Checklist = @(
    'Kế hoạch giải cứu thanh khoản 30-60-90 ngày (Turnaround Action Plan).',
    'Bảng theo dõi dòng tiền hàng ngày (Daily Cash Tracker) và Dự báo 13 tuần khẩn cấp.',
    'Danh mục tài sản/tồn kho thanh lý thu tiền nhanh và Mục tiêu thu hồi AR.',
    'Bộ hồ sơ đề nghị cơ cấu nợ gửi ngân hàng và Lịch trả nợ đàm phán lại với nhà cung cấp.'
)

switch ($Mode) {
    'Info' {
        [PSCustomObject]@{
            Id = $SkillId
            Slug = $SkillSlug
            Title = 'Kế hoạch tái cấu trúc dòng tiền khẩn cấp khi doanh nghiệp hụt thanh khoản'
            Category = 'Tài chính Doanh nghiệp, Dòng tiền & Gọi vốn'
            RequiredInputs = $RequiredInputs.Count
            ChecklistItems = $Checklist.Count
            CloneCommand = "git clone $RepoUrl $TargetDir"
        } | Format-List
    }
    'Checklist' {
        for ($i = 0; $i -lt $Checklist.Count; $i++) {
            Write-Output ("{0}. [ ] {1}" -f ($i + 1), $Checklist[$i])
        }
    }
    'Template' {
        $outPath = if ($Path) { $Path } else { "$SkillSlug-input.json" }
        $tpl = [ordered]@{}
        foreach ($item in $RequiredInputs) { $tpl[$item.Field] = '' }
        $tpl | ConvertTo-Json -Depth 4 | Set-Content -Path $outPath -Encoding UTF8
        Write-Output "Created template at $outPath"
    }
    'Validate' {
        if (-not $Path -or -not (Test-Path $Path)) { throw "Provide an existing JSON file via -Path." }
        $payload = Get-Content -Path $Path -Raw -Encoding UTF8 | ConvertFrom-Json
        $missing = @()
        $present = @()
        foreach ($item in $RequiredInputs) {
            $f = $item.Field
            $val = $payload.$f
            if ($null -eq $val -or [string]::IsNullOrWhiteSpace([string]$val)) { $missing += $f } else { $present += $f }
        }
        [PSCustomObject]@{ Skill = $SkillSlug; Ready = ($missing.Count -eq 0); Present = $present; Missing = $missing } | ConvertTo-Json -Depth 4
        if ($missing.Count -gt 0) { exit 2 }
    }
    'InstallLocal' {
        git clone $RepoUrl $TargetDir
    }
}
