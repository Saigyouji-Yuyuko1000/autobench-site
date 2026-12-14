<template>
  <svg
    viewBox="0 0 880 328"
    xmlns="http://www.w3.org/2000/svg"
    role="img"
    aria-label="Figure 2: Probe A 题目与评分器质量审计流程图"
  >
    <defs>
      <filter id="pa-shadow" x="-6%" y="-12%" width="112%" height="130%">
        <feDropShadow dx="0" dy="2" stdDeviation="2.6" flood-color="#0f172a" flood-opacity="0.06" />
      </filter>
      <marker
        id="pa-blue"
        viewBox="0 0 10 10"
        refX="8"
        refY="5"
        markerWidth="6"
        markerHeight="6"
        orient="auto-start-reverse"
      >
        <path d="M 0 1.4 L 8.6 5 L 0 8.6 z" fill="#2f64ea" />
      </marker>
      <marker
        id="pa-slate"
        viewBox="0 0 10 10"
        refX="8"
        refY="5"
        markerWidth="5.5"
        markerHeight="5.5"
        orient="auto-start-reverse"
      >
        <path d="M 0 1.5 L 8.6 5 L 0 8.5 z" fill="#64748b" />
      </marker>
      <marker
        id="pa-amber"
        viewBox="0 0 10 10"
        refX="8"
        refY="5"
        markerWidth="6"
        markerHeight="6"
        orient="auto-start-reverse"
      >
        <path d="M 0 1.4 L 8.6 5 L 0 8.6 z" fill="#b45309" />
      </marker>
      <marker
        id="pa-rose"
        viewBox="0 0 10 10"
        refX="8"
        refY="5"
        markerWidth="6"
        markerHeight="6"
        orient="auto-start-reverse"
      >
        <path d="M 0 1.4 L 8.6 5 L 0 8.6 z" fill="#be123c" />
      </marker>
    </defs>

    <rect x="0.5" y="0.5" width="879" height="327" rx="10" fill="#ffffff" />

    <!-- ==================== STAGE 1: 输入与前置快检 ==================== -->
    <g filter="url(#pa-shadow)">
      <rect x="24" y="60" width="176" height="44" rx="9" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.5" />
      <text
        x="112"
        y="87"
        text-anchor="middle"
        font-family="ui-sans-serif, system-ui, PingFang SC, sans-serif"
        font-size="13.5"
        font-weight="700"
        fill="#0f172a"
      >
        待测 Benchmark
      </text>
    </g>

    <line x1="112" y1="104" x2="112" y2="126" stroke="#2f64ea" stroke-width="1.7" marker-end="url(#pa-blue)" />

    <g filter="url(#pa-shadow)">
      <rect x="24" y="132" width="176" height="44" rx="9" fill="#184bd7" />
      <text
        x="112"
        y="159"
        text-anchor="middle"
        font-family="ui-sans-serif, system-ui, PingFang SC, sans-serif"
        font-size="13.5"
        font-weight="700"
        fill="#ffffff"
      >
        预冻结规则与抽样
      </text>
    </g>

    <line x1="112" y1="176" x2="112" y2="198" stroke="#2f64ea" stroke-width="1.7" marker-end="url(#pa-blue)" />

    <g filter="url(#pa-shadow)">
      <rect x="24" y="204" width="176" height="44" rx="9" fill="#f8fafe" stroke="#477dfb" stroke-width="1.5" />
      <text
        x="112"
        y="231"
        text-anchor="middle"
        font-family="ui-sans-serif, system-ui, PingFang SC, sans-serif"
        font-size="13.5"
        font-weight="700"
        fill="#184bd7"
      >
        全局公共路径快检
      </text>
    </g>

    <!-- Connector: 全局公共路径快检 -> 单题抽审 -->
    <path
      d="M 200 226 L 218 226 Q 224 226 224 220 L 224 160 Q 224 154 230 154 L 240 154"
      fill="none"
      stroke="#2f64ea"
      stroke-width="1.8"
      marker-end="url(#pa-blue)"
    />

    <!-- ==================== STAGE 2: 单题随机抽审 ==================== -->
    <rect x="246" y="52" width="314" height="206" rx="11" fill="#f8fafc" stroke="#dbe3ee" stroke-width="1.2" />
    <text
      x="262"
      y="72"
      font-family="ui-sans-serif, system-ui, PingFang SC, sans-serif"
      font-size="11.5"
      font-weight="700"
      fill="#64748b"
    >
      单题随机抽审
    </text>
    <text
      x="544"
      y="72"
      text-anchor="end"
      font-family="ui-sans-serif, system-ui, PingFang SC, sans-serif"
      font-size="11.5"
      font-weight="700"
      fill="#184bd7"
    >
      首抽 m₁ 题
    </text>

    <!-- 3 Parallel Dimensions -->
    <g filter="url(#pa-shadow)">
      <rect x="262" y="86" width="136" height="40" rx="8" fill="#ffffff" stroke="#aac4f8" stroke-width="1.3" />
      <text
        x="330"
        y="111"
        text-anchor="middle"
        font-family="ui-sans-serif, system-ui, PingFang SC, sans-serif"
        font-size="12.8"
        font-weight="700"
        fill="#153da9"
      >
        题目有效性
      </text>
    </g>

    <g filter="url(#pa-shadow)">
      <rect x="262" y="138" width="136" height="40" rx="8" fill="#ffffff" stroke="#aac4f8" stroke-width="1.3" />
      <text
        x="330"
        y="163"
        text-anchor="middle"
        font-family="ui-sans-serif, system-ui, PingFang SC, sans-serif"
        font-size="12.8"
        font-weight="700"
        fill="#153da9"
      >
        评分器有效性
      </text>
    </g>

    <g filter="url(#pa-shadow)">
      <rect x="262" y="190" width="136" height="40" rx="8" fill="#f0fdfa" stroke="#5eead4" stroke-width="1.3" />
      <text
        x="330"
        y="215"
        text-anchor="middle"
        font-family="ui-sans-serif, system-ui, PingFang SC, sans-serif"
        font-size="12.8"
        font-weight="700"
        fill="#0f766e"
      >
        领域扩展项
      </text>
    </g>

    <!-- 3-to-1 Merge Lines -->
    <path d="M 398 106 L 414 106 Q 419 106 419 111 L 419 158" fill="none" stroke="#94a3b8" stroke-width="1.4" />
    <line x1="398" y1="158" x2="434" y2="158" stroke="#64748b" stroke-width="1.5" marker-end="url(#pa-slate)" />
    <path d="M 398 210 L 414 210 Q 419 210 419 205 L 419 158" fill="none" stroke="#94a3b8" stroke-width="1.4" />

    <!-- Per-Task Merge Box -->
    <g filter="url(#pa-shadow)">
      <rect x="440" y="124" width="104" height="68" rx="9" fill="#ffffff" stroke="#2f64ea" stroke-width="1.5" />
      <text
        x="492"
        y="153"
        text-anchor="middle"
        font-family="ui-sans-serif, system-ui, PingFang SC, sans-serif"
        font-size="12.5"
        font-weight="700"
        fill="#184bd7"
      >
        按题号合并
      </text>
      <text
        x="492"
        y="175"
        text-anchor="middle"
        font-family="ui-sans-serif, system-ui, PingFang SC, sans-serif"
        font-size="12"
        font-weight="600"
        fill="#475569"
      >
        A / D / R
      </text>
    </g>

    <!-- Connector: 单题抽审 -> 整榜 ADR 落档 -->
    <line x1="560" y1="158" x2="590" y2="158" stroke="#2f64ea" stroke-width="1.8" marker-end="url(#pa-blue)" />

    <!-- ==================== STAGE 3: 整榜统计与 ADR 落档 ==================== -->
    <rect x="596" y="52" width="246" height="206" rx="11" fill="#f8fafc" stroke="#dbe3ee" stroke-width="1.2" />
    <text
      x="612"
      y="72"
      font-family="ui-sans-serif, system-ui, PingFang SC, sans-serif"
      font-size="11.5"
      font-weight="700"
      fill="#64748b"
    >
      整榜 ADR 落档
    </text>

    <!-- Statistical Aggregation Pill -->
    <rect x="612" y="82" width="214" height="32" rx="7" fill="#f1f5fe" stroke="#c9dafa" stroke-width="1.1" />
    <text
      x="719"
      y="102.5"
      text-anchor="middle"
      font-family="ui-sans-serif, system-ui, PingFang SC, sans-serif"
      font-size="12"
      font-weight="700"
      fill="#184bd7"
    >
      Clopper–Pearson 95% 区间
    </text>

    <!-- Verdict Cards -->
    <g filter="url(#pa-shadow)">
      <rect x="612" y="124" width="214" height="34" rx="8" fill="#f0fdf4" stroke="#4ade80" stroke-width="1.3" />
      <text
        x="626"
        y="145.5"
        font-family="ui-sans-serif, system-ui, PingFang SC, sans-serif"
        font-size="12.5"
        font-weight="700"
        fill="#15803d"
      >
        A 接受
      </text>
      <text
        x="812"
        y="145.5"
        text-anchor="end"
        font-family="ui-sans-serif, system-ui, PingFang SC, sans-serif"
        font-size="11.8"
        font-weight="600"
        fill="#166534"
      >
        上界 &lt; 20%
      </text>
    </g>

    <g filter="url(#pa-shadow)">
      <rect x="612" y="167" width="214" height="34" rx="8" fill="#fffbeb" stroke="#fcd34d" stroke-width="1.3" />
      <text
        x="626"
        y="188.5"
        font-family="ui-sans-serif, system-ui, PingFang SC, sans-serif"
        font-size="12.5"
        font-weight="700"
        fill="#b45309"
      >
        D 存疑
      </text>
      <text
        x="812"
        y="188.5"
        text-anchor="end"
        font-family="ui-sans-serif, system-ui, PingFang SC, sans-serif"
        font-size="11.8"
        font-weight="600"
        fill="#92400e"
      >
        区间跨 20%
      </text>
    </g>

    <g filter="url(#pa-shadow)">
      <rect x="612" y="210" width="214" height="34" rx="8" fill="#fff1f2" stroke="#fda4af" stroke-width="1.3" />
      <text
        x="626"
        y="231.5"
        font-family="ui-sans-serif, system-ui, PingFang SC, sans-serif"
        font-size="12.5"
        font-weight="700"
        fill="#be123c"
      >
        R 拒收
      </text>
      <text
        x="812"
        y="231.5"
        text-anchor="end"
        font-family="ui-sans-serif, system-ui, PingFang SC, sans-serif"
        font-size="11.8"
        font-weight="600"
        fill="#9f1239"
      >
        下界 ≥ 20%
      </text>
    </g>

    <!-- ==================== TOP LOOP: 首轮判 D 补抽至 m₂ (ZERO CROSSING) ==================== -->
    <path
      d="M 826 184 L 854 184 Q 862 184 862 176 L 862 30 Q 862 22 854 22 L 411 22 Q 403 22 403 30 L 403 46"
      fill="none"
      stroke="#b45309"
      stroke-width="1.6"
      stroke-dasharray="4,3"
      marker-end="url(#pa-amber)"
    />
    <rect x="546" y="12" width="174" height="20" rx="10" fill="#fffbeb" stroke="#fcd34d" stroke-width="1" />
    <text
      x="633"
      y="26"
      text-anchor="middle"
      font-family="ui-sans-serif, system-ui, PingFang SC, sans-serif"
      font-size="11"
      font-weight="700"
      fill="#b45309"
    >
      首轮判 D 补抽至 m₂ 重算
    </text>

    <!-- ==================== BOTTOM SHORTCUT: 确认全局失效直接停审 (ZERO CROSSING) ==================== -->
    <path
      d="M 112 248 L 112 290 Q 112 298 120 298 L 711 298 Q 719 298 719 290 L 719 250"
      fill="none"
      stroke="#be123c"
      stroke-width="1.6"
      marker-end="url(#pa-rose)"
    />
    <rect x="330" y="287" width="174" height="22" rx="11" fill="#fff1f2" stroke="#fda4af" stroke-width="1" />
    <text
      x="417"
      y="302"
      text-anchor="middle"
      font-family="ui-sans-serif, system-ui, PingFang SC, sans-serif"
      font-size="11"
      font-weight="700"
      fill="#be123c"
    >
      确认全局失效直接停审
    </text>
  </svg>
</template>
