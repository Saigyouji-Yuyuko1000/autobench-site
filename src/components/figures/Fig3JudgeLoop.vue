<template>
  <svg
    viewBox="0 0 880 358"
    xmlns="http://www.w3.org/2000/svg"
    role="img"
    aria-label="Figure 3: Judge 评审总纲、单轨锚点插入与轮次归档闭环图"
  >
    <defs>
      <filter id="acl-shadow-2" x="-6%" y="-8%" width="112%" height="122%">
        <feDropShadow dx="0" dy="2" stdDeviation="3" flood-color="#0f172a" flood-opacity="0.06" />
      </filter>
      <marker
        id="f2-blue"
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
        id="f2-amber"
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

    <rect x="0.5" y="0.5" width="879" height="357" rx="10" fill="#ffffff" />

    <!-- Column 1 -->
    <rect x="18" y="20" width="188" height="318" rx="10" fill="#f8fafc" stroke="#e2e8f0" stroke-width="1" />
    <text
      x="32"
      y="40"
      font-family="ui-monospace, Menlo, monospace"
      font-size="9.8"
      font-weight="600"
      fill="#64748b"
      letter-spacing="0.05em"
    >
      1. TEXTUAL PROTOCOL
    </text>

    <g filter="url(#acl-shadow-2)">
      <rect x="32" y="54" width="160" height="46" rx="8" fill="#184bd7" />
      <text
        x="112"
        y="75"
        text-anchor="middle"
        font-family="ui-sans-serif, system-ui, PingFang SC, sans-serif"
        font-size="13"
        font-weight="700"
        fill="#ffffff"
      >
        评审总纲
      </text>
      <text
        x="112"
        y="91"
        text-anchor="middle"
        font-family="ui-sans-serif, system-ui, PingFang SC, sans-serif"
        font-size="10.2"
        fill="#dce7ff"
      >
        纯文本规则 · 跨轮不变
      </text>
    </g>

    <text x="112" y="110" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="700" fill="#94a3b8">
      +
    </text>

    <rect x="32" y="114" width="160" height="44" rx="8" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.2" />
    <text
      x="112"
      y="134"
      text-anchor="middle"
      font-family="ui-sans-serif, system-ui, PingFang SC, sans-serif"
      font-size="12.6"
      font-weight="700"
      fill="#1e293b"
    >
      评审 Notes
    </text>
    <text
      x="112"
      y="149"
      text-anchor="middle"
      font-family="ui-sans-serif, system-ui, PingFang SC, sans-serif"
      font-size="10"
      fill="#64748b"
    >
      64 篇评测审计经验
    </text>

    <line x1="112" y1="158" x2="112" y2="180" stroke="#2f64ea" stroke-width="1.5" marker-end="url(#f2-blue)" />

    <rect x="32" y="186" width="160" height="40" rx="8" fill="#f1f5fe" stroke="#aac4f8" stroke-width="1.2" />
    <text
      x="112"
      y="210"
      text-anchor="middle"
      font-family="ui-sans-serif, system-ui, PingFang SC, sans-serif"
      font-size="12.4"
      font-weight="700"
      fill="#184bd7"
    >
      Auto Research 细化
    </text>

    <line x1="112" y1="226" x2="112" y2="250" stroke="#2f64ea" stroke-width="1.5" marker-end="url(#f2-blue)" />

    <rect x="32" y="256" width="160" height="64" rx="8" fill="#ffffff" stroke="#2f64ea" stroke-width="1.6" />
    <text
      x="112"
      y="279"
      text-anchor="middle"
      font-family="ui-sans-serif, system-ui, PingFang SC, sans-serif"
      font-size="12.6"
      font-weight="700"
      fill="#184bd7"
    >
      场景评审细则
    </text>
    <text x="112" y="297" text-anchor="middle" font-family="ui-monospace, Menlo, monospace" font-size="10" fill="#475569">
      judge_protocol.md
    </text>
    <text
      x="112"
      y="311"
      text-anchor="middle"
      font-family="ui-sans-serif, system-ui, PingFang SC, sans-serif"
      font-size="9.8"
      fill="#64748b"
    >
      V0 前生成 · 整代冻结
    </text>

    <line x1="206" y1="179" x2="226" y2="179" stroke="#2f64ea" stroke-width="1.8" marker-end="url(#f2-blue)" />

    <!-- Column 2 -->
    <rect x="232" y="20" width="332" height="318" rx="10" fill="#fffbeb" stroke="#fcd34d" stroke-width="1.3" />
    <text
      x="246"
      y="40"
      font-family="ui-monospace, Menlo, monospace"
      font-size="9.8"
      font-weight="600"
      fill="#92400e"
      letter-spacing="0.05em"
    >
      2. INDEPENDENT SCORING · 50% / 50%
    </text>

    <rect x="246" y="54" width="304" height="98" rx="8" fill="#ffffff" stroke="#fde68a" stroke-width="1.2" />
    <text
      x="260"
      y="75"
      font-family="ui-sans-serif, system-ui, PingFang SC, sans-serif"
      font-size="12.6"
      font-weight="700"
      fill="#184bd7"
    >
      大类 1 · 实跑检验
    </text>
    <rect x="480" y="61" width="58" height="19" rx="9" fill="#f1f5fe" />
    <text x="509" y="74" text-anchor="middle" font-family="ui-monospace, Menlo, monospace" font-size="10.2" font-weight="700" fill="#184bd7">
      50%
    </text>
    <text x="260" y="96" font-family="ui-sans-serif, system-ui, PingFang SC, sans-serif" font-size="11.2" fill="#334155">
      1.1 偏序关系 60%：强模型显著高于弱模型
    </text>
    <text x="260" y="114" font-family="ui-sans-serif, system-ui, PingFang SC, sans-serif" font-size="11.2" fill="#334155">
      1.2 难度与饱和度 40%：干净题集上未饱和
    </text>
    <text x="260" y="136" font-family="ui-sans-serif, system-ui, PingFang SC, sans-serif" font-size="10.5" font-weight="600" fill="#0f766e">
      + [可扩展槽位 · 支持多个，如 RSI 迁移]
    </text>

    <line
      x1="398"
      y1="152"
      x2="398"
      y2="176"
      stroke="#b45309"
      stroke-width="1.4"
      stroke-dasharray="3,2"
      marker-end="url(#f2-amber)"
    />
    <rect x="410" y="155" width="126" height="17" rx="4" fill="#fef3c7" />
    <text
      x="473"
      y="167"
      text-anchor="middle"
      font-family="ui-sans-serif, system-ui, PingFang SC, sans-serif"
      font-size="9.8"
      font-weight="600"
      fill="#92400e"
    >
      真实解题轨迹传入审题
    </text>

    <rect x="246" y="182" width="304" height="114" rx="8" fill="#ffffff" stroke="#fde68a" stroke-width="1.2" />
    <text
      x="260"
      y="203"
      font-family="ui-sans-serif, system-ui, PingFang SC, sans-serif"
      font-size="12.6"
      font-weight="700"
      fill="#184bd7"
    >
      大类 2 · Multi-Agent Review
    </text>
    <rect x="480" y="189" width="58" height="19" rx="9" fill="#f1f5fe" />
    <text x="509" y="202" text-anchor="middle" font-family="ui-monospace, Menlo, monospace" font-size="10.2" font-weight="700" fill="#184bd7">
      50%
    </text>
    <text x="260" y="224" font-family="ui-sans-serif, system-ui, PingFang SC, sans-serif" font-size="11.1" fill="#334155">
      2.1 领域真实性 25%：真实复杂度，不卡死解法
    </text>
    <text x="260" y="242" font-family="ui-sans-serif, system-ui, PingFang SC, sans-serif" font-size="11.1" fill="#334155">
      2.2 防泄漏与隔离 30%：静态不剧透，动态隔离
    </text>
    <text x="260" y="260" font-family="ui-sans-serif, system-ui, PingFang SC, sans-serif" font-size="11.1" fill="#334155">
      2.3 判分与参考解 45%：空跑 0，标答满，不误杀放水
    </text>
    <text x="260" y="281" font-family="ui-sans-serif, system-ui, PingFang SC, sans-serif" font-size="10.5" font-weight="600" fill="#0f766e">
      + [可扩展槽位 · 支持多个，如 Hack Agent 漏洞测试]
    </text>

    <rect x="246" y="305" width="304" height="22" rx="6" fill="#fef3c7" />
    <text
      x="398"
      y="319.5"
      text-anchor="middle"
      font-family="ui-sans-serif, system-ui, PingFang SC, sans-serif"
      font-size="10.2"
      font-weight="600"
      fill="#92400e"
    >
      各维独立计分 · 大集等比例抽样均值 · 槽位封顶 30%
    </text>

    <line x1="564" y1="179" x2="584" y2="179" stroke="#b45309" stroke-width="1.8" marker-end="url(#f2-amber)" />

    <!-- Column 3 -->
    <rect x="590" y="20" width="272" height="318" rx="10" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.2" />
    <text
      x="604"
      y="40"
      font-family="ui-monospace, Menlo, monospace"
      font-size="9.8"
      font-weight="600"
      fill="#334155"
      letter-spacing="0.05em"
    >
      3. PARTIAL-ORDER INSERTION
    </text>

    <line x1="620" y1="74" x2="620" y2="210" stroke="#94a3b8" stroke-width="1.8" />
    <polygon points="620,62 615,72 625,72" fill="#15803d" />
    <circle cx="620" cy="84" r="4.5" fill="#15803d" />
    <circle cx="620" cy="142" r="5.5" fill="#184bd7" />
    <circle cx="620" cy="200" r="4.5" fill="#be123c" />

    <rect x="636" y="60" width="212" height="48" rx="8" fill="#f0fdf4" stroke="#86efac" stroke-width="1.2" />
    <text x="648" y="80" font-family="ui-sans-serif, system-ui, PingFang SC, sans-serif" font-size="12" font-weight="700" fill="#15803d">
      Accept 区间 · 洁净前沿集
    </text>
    <text x="648" y="97" font-family="ui-sans-serif, system-ui, PingFang SC, sans-serif" font-size="10.2" fill="#166534">
      BLE 去脏子集 + 强防作弊前沿 Bench
    </text>

    <g filter="url(#acl-shadow-2)">
      <rect x="636" y="118" width="212" height="48" rx="8" fill="#184bd7" />
      <text x="648" y="138" font-family="ui-sans-serif, system-ui, PingFang SC, sans-serif" font-size="12.2" font-weight="700" fill="#ffffff">
        匿名插入待评 Bench / V_t
      </text>
      <text x="648" y="155" font-family="ui-sans-serif, system-ui, PingFang SC, sans-serif" font-size="10.2" fill="#dce7ff">
        局部成对比较 · 测稳定度与相对排位
      </text>
    </g>

    <rect x="636" y="176" width="212" height="48" rx="8" fill="#fff1f2" stroke="#fda4af" stroke-width="1.2" />
    <text x="648" y="196" font-family="ui-sans-serif, system-ui, PingFang SC, sans-serif" font-size="12" font-weight="700" fill="#be123c">
      Reject 区间 · 缺陷全量集
    </text>
    <text x="648" y="213" font-family="ui-sans-serif, system-ui, PingFang SC, sans-serif" font-size="10.2" fill="#9f1239">
      已饱和 / 算分 Bug / 绕过 / 误杀全量
    </text>

    <rect x="606" y="242" width="118" height="44" rx="7" fill="#f0fdf4" stroke="#86efac" stroke-width="1.1" />
    <text
      x="665"
      y="261"
      text-anchor="middle"
      font-family="ui-sans-serif, system-ui, PingFang SC, sans-serif"
      font-size="11.2"
      font-weight="700"
      fill="#15803d"
    >
      优于上一轮
    </text>
    <text
      x="665"
      y="277"
      text-anchor="middle"
      font-family="ui-sans-serif, system-ui, PingFang SC, sans-serif"
      font-size="9.8"
      fill="#166534"
    >
      沿用本轮流程进化
    </text>

    <rect x="732" y="242" width="116" height="44" rx="7" fill="#fffbeb" stroke="#fcd34d" stroke-width="1.1" />
    <text
      x="790"
      y="261"
      text-anchor="middle"
      font-family="ui-sans-serif, system-ui, PingFang SC, sans-serif"
      font-size="11.2"
      font-weight="700"
      fill="#b45309"
    >
      差于上一轮
    </text>
    <text
      x="790"
      y="277"
      text-anchor="middle"
      font-family="ui-sans-serif, system-ui, PingFang SC, sans-serif"
      font-size="9.8"
      fill="#92400e"
    >
      弃用 · 回退最优流程
    </text>

    <rect x="606" y="298" width="242" height="26" rx="6" fill="#f1f5fe" stroke="#c9dafa" stroke-width="1" />
    <text
      x="727"
      y="315"
      text-anchor="middle"
      font-family="ui-sans-serif, system-ui, PingFang SC, sans-serif"
      font-size="10.2"
      font-weight="600"
      fill="#184bd7"
    >
      ↺ 每轮流程与 Bench 独立存档写入序列
    </text>
  </svg>
</template>
