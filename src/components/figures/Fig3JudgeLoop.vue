<template>
  <svg
    viewBox="0 0 880 318"
    xmlns="http://www.w3.org/2000/svg"
    role="img"
    aria-label="Figure 3: Judge 评审总纲与各领域偏序插入闭环图"
  >
    <defs>
      <filter id="f3-shadow" x="-6%" y="-10%" width="112%" height="126%">
        <feDropShadow dx="0" dy="2" stdDeviation="2.8" flood-color="#0f172a" flood-opacity="0.06" />
      </filter>
      <marker
        id="f3-blue"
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
        id="f3-amber"
        viewBox="0 0 10 10"
        refX="8"
        refY="5"
        markerWidth="6"
        markerHeight="6"
        orient="auto-start-reverse"
      >
        <path d="M 0 1.4 L 8.6 5 L 0 8.6 z" fill="#b45309" />
      </marker>
    </defs>

    <rect x="0.5" y="0.5" width="879" height="317" rx="10" fill="#ffffff" />

    <!-- Column 1: 评审细则生成 -->
    <rect x="20" y="20" width="194" height="278" rx="10" fill="#f8fafc" stroke="#e2e8f0" stroke-width="1" />
    <text x="36" y="42" font-family="ui-sans-serif, system-ui, PingFang SC, sans-serif" font-size="11.5" font-weight="700" fill="#64748b">
      1. 冻结评审细则
    </text>

    <g filter="url(#f3-shadow)">
      <rect x="36" y="58" width="162" height="42" rx="8" fill="#184bd7" />
      <text x="117" y="84" text-anchor="middle" font-family="ui-sans-serif, system-ui, PingFang SC, sans-serif" font-size="13.5" font-weight="700" fill="#ffffff">
        评审总纲
      </text>
    </g>

    <text x="117" y="114" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="700" fill="#94a3b8">
      +
    </text>

    <rect x="36" y="122" width="162" height="40" rx="8" fill="#ffffff" stroke="#5eead4" stroke-width="1.4" />
    <text x="117" y="147" text-anchor="middle" font-family="ui-sans-serif, system-ui, PingFang SC, sans-serif" font-size="13" font-weight="700" fill="#0f766e">
      知识库 · 评审 Notes
    </text>

    <line x1="117" y1="162" x2="117" y2="184" stroke="#2f64ea" stroke-width="1.6" marker-end="url(#f3-blue)" />

    <rect x="36" y="190" width="162" height="36" rx="8" fill="#f1f5fe" stroke="#aac4f8" stroke-width="1.2" />
    <text x="117" y="213" text-anchor="middle" font-family="ui-sans-serif, system-ui, PingFang SC, sans-serif" font-size="12.5" font-weight="700" fill="#184bd7">
      Auto Research 细化
    </text>

    <line x1="117" y1="226" x2="117" y2="246" stroke="#2f64ea" stroke-width="1.6" marker-end="url(#f3-blue)" />

    <rect x="36" y="252" width="162" height="34" rx="8" fill="#ffffff" stroke="#2f64ea" stroke-width="1.5" />
    <text x="117" y="273.5" text-anchor="middle" font-family="ui-sans-serif, system-ui, PingFang SC, sans-serif" font-size="12.5" font-weight="700" fill="#184bd7">
      场景评审细则 · 整代冻结
    </text>

    <!-- Arrow Col 1 -> Col 2 -->
    <line x1="214" y1="159" x2="236" y2="159" stroke="#2f64ea" stroke-width="1.8" marker-end="url(#f3-blue)" />

    <!-- Column 2: 双大类独立计分 -->
    <rect x="242" y="20" width="308" height="278" rx="10" fill="#fffbeb" stroke="#fcd34d" stroke-width="1.3" />
    <text x="258" y="42" font-family="ui-sans-serif, system-ui, PingFang SC, sans-serif" font-size="11.5" font-weight="700" fill="#92400e">
      2. 双大类独立计分
    </text>

    <!-- Block 1 -->
    <rect x="258" y="58" width="276" height="84" rx="8" fill="#ffffff" stroke="#fde68a" stroke-width="1.2" />
    <text x="272" y="80" font-family="ui-sans-serif, system-ui, PingFang SC, sans-serif" font-size="13" font-weight="700" fill="#184bd7">
      实跑检验 · 50%
    </text>
    <text x="272" y="102" font-family="ui-sans-serif, system-ui, PingFang SC, sans-serif" font-size="11.5" fill="#334155">
      偏序关系 60%  ·  难度与饱和度 40%
    </text>
    <text x="272" y="124" font-family="ui-sans-serif, system-ui, PingFang SC, sans-serif" font-size="11" font-weight="600" fill="#0f766e">
      + 按领域扩展槽位
    </text>

    <line x1="396" y1="142" x2="396" y2="164" stroke="#b45309" stroke-width="1.5" stroke-dasharray="3,2" marker-end="url(#f3-amber)" />

    <!-- Block 2 -->
    <rect x="258" y="170" width="276" height="90" rx="8" fill="#ffffff" stroke="#fde68a" stroke-width="1.2" />
    <text x="272" y="192" font-family="ui-sans-serif, system-ui, PingFang SC, sans-serif" font-size="13" font-weight="700" fill="#184bd7">
      Multi-Agent Review · 50%
    </text>
    <text x="272" y="214" font-family="ui-sans-serif, system-ui, PingFang SC, sans-serif" font-size="11.5" fill="#334155">
      领域真实性 25% · 防泄漏 30% · 判分合理 45%
    </text>
    <text x="272" y="238" font-family="ui-sans-serif, system-ui, PingFang SC, sans-serif" font-size="11" font-weight="600" fill="#0f766e">
      + 结合解题轨迹 · 大集抽样均值 · 可扩展槽位
    </text>

    <text x="396" y="282" text-anchor="middle" font-family="ui-sans-serif, system-ui, PingFang SC, sans-serif" font-size="11" font-weight="600" fill="#92400e">
      各维独立计分 · 槽位权重封顶 30%
    </text>

    <!-- Arrow Col 2 -> Col 3 -->
    <line x1="550" y1="159" x2="572" y2="159" stroke="#b45309" stroke-width="1.8" marker-end="url(#f3-amber)" />

    <!-- Column 3: 各领域偏序列表插入闭环 -->
    <rect x="578" y="20" width="282" height="278" rx="10" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.2" />
    <text x="594" y="42" font-family="ui-sans-serif, system-ui, PingFang SC, sans-serif" font-size="11.5" font-weight="700" fill="#334155">
      3. 各领域偏序插入与归档
    </text>

    <!-- Vertical ranking axis -->
    <line x1="606" y1="74" x2="606" y2="194" stroke="#94a3b8" stroke-width="1.8" />
    <polygon points="606,62 601,72 611,72" fill="#15803d" />
    <circle cx="606" cy="82" r="4.5" fill="#15803d" />
    <circle cx="606" cy="134" r="5.5" fill="#184bd7" />
    <circle cx="606" cy="186" r="4.5" fill="#be123c" />

    <rect x="622" y="62" width="222" height="40" rx="8" fill="#f0fdf4" stroke="#86efac" stroke-width="1.2" />
    <text x="733" y="87" text-anchor="middle" font-family="ui-sans-serif, system-ui, PingFang SC, sans-serif" font-size="12.5" font-weight="700" fill="#15803d">
      该领域前列 · 高质量洁净集
    </text>

    <g filter="url(#f3-shadow)">
      <rect x="622" y="114" width="222" height="40" rx="8" fill="#184bd7" />
      <text x="733" y="139" text-anchor="middle" font-family="ui-sans-serif, system-ui, PingFang SC, sans-serif" font-size="12.5" font-weight="700" fill="#ffffff">
        匿名插入新 Bench / V_t
      </text>
    </g>

    <rect x="622" y="166" width="222" height="40" rx="8" fill="#fff1f2" stroke="#fda4af" stroke-width="1.2" />
    <text x="733" y="191" text-anchor="middle" font-family="ui-sans-serif, system-ui, PingFang SC, sans-serif" font-size="12.5" font-weight="700" fill="#be123c">
      该领域后列 · 典型缺陷集
    </text>

    <!-- Decision outcomes -->
    <rect x="594" y="222" width="121" height="36" rx="7" fill="#f0fdf4" stroke="#86efac" stroke-width="1.1" />
    <text x="654.5" y="244.5" text-anchor="middle" font-family="ui-sans-serif, system-ui, PingFang SC, sans-serif" font-size="11.5" font-weight="700" fill="#15803d">
      优于上轮 · 沿用
    </text>

    <rect x="723" y="222" width="121" height="36" rx="7" fill="#fffbeb" stroke="#fcd34d" stroke-width="1.1" />
    <text x="783.5" y="244.5" text-anchor="middle" font-family="ui-sans-serif, system-ui, PingFang SC, sans-serif" font-size="11.5" font-weight="700" fill="#b45309">
      差于上轮 · 回退
    </text>

    <text x="719" y="282" text-anchor="middle" font-family="ui-sans-serif, system-ui, PingFang SC, sans-serif" font-size="11" font-weight="600" fill="#184bd7">
      ↺ 每轮流程与 Bench 独立存档写入序列
    </text>
  </svg>
</template>
