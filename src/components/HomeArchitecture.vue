<template>
  <section id="architecture" class="mt-14 scroll-mt-20">
    <div class="border-b border-gray-200 pb-3 dark:border-gray-800">
      <h2 class="text-xl font-semibold tracking-tight text-gray-950 dark:text-white">
        整体架构
      </h2>
    </div>

    <div class="mt-5 overflow-hidden rounded-xl border border-gray-200 bg-white shadow-2xs dark:border-gray-800">
      <svg
        viewBox="0 0 880 460"
        xmlns="http://www.w3.org/2000/svg"
        role="img"
        aria-label="AutoBench 整体架构与造题流程进化闭环图"
        class="block h-auto w-full"
      >
        <defs>
          <filter id="home-arch-shadow" x="-6%" y="-10%" width="112%" height="126%">
            <feDropShadow dx="0" dy="2" stdDeviation="3" flood-color="#0f172a" flood-opacity="0.06" />
          </filter>
          <marker
            id="ha-blue"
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
            id="ha-blue-sm"
            viewBox="0 0 10 10"
            refX="8"
            refY="5"
            markerWidth="5"
            markerHeight="5"
            orient="auto-start-reverse"
          >
            <path d="M 0 1.6 L 8.6 5 L 0 8.4 z" fill="#477dfb" />
          </marker>
          <marker
            id="ha-teal"
            viewBox="0 0 10 10"
            refX="8"
            refY="5"
            markerWidth="6"
            markerHeight="6"
            orient="auto-start-reverse"
          >
            <path d="M 0 1.4 L 8.6 5 L 0 8.6 z" fill="#0f766e" />
          </marker>
          <marker
            id="ha-slate"
            viewBox="0 0 10 10"
            refX="8"
            refY="5"
            markerWidth="6"
            markerHeight="6"
            orient="auto-start-reverse"
          >
            <path d="M 0 1.4 L 8.6 5 L 0 8.6 z" fill="#64748b" />
          </marker>
          <marker
            id="ha-amber"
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

        <rect x="0.5" y="0.5" width="879" height="459" rx="10" fill="#ffffff" />

        <!-- ROW 1: Super Agent <-> 可进化造题蓝图 -->
        <g filter="url(#home-arch-shadow)">
          <rect x="44" y="44" width="266" height="58" rx="10" fill="#184bd7" />
          <g
            transform="translate(70, 63)"
            fill="none"
            stroke="#ffffff"
            stroke-width="1.7"
            stroke-linecap="round"
            stroke-linejoin="round"
          >
            <polygon points="10 1 19 5.5 10 10 1 5.5 10 1" />
            <polyline points="1 10.5 10 15 19 10.5" />
            <polyline points="1 15 10 19.5 19 15" />
          </g>
          <text
            x="104"
            y="78.5"
            font-family="ui-sans-serif, system-ui, PingFang SC, sans-serif"
            font-size="15"
            font-weight="700"
            fill="#ffffff"
          >
            顶层编排 Super Agent
          </text>
        </g>

        <line
          x1="318"
          y1="73"
          x2="398"
          y2="73"
          stroke="#2f64ea"
          stroke-width="1.7"
          marker-start="url(#ha-blue)"
          marker-end="url(#ha-blue)"
        />

        <g filter="url(#home-arch-shadow)">
          <rect
            x="406"
            y="44"
            width="294"
            height="58"
            rx="10"
            fill="#f8fafe"
            stroke="#477dfb"
            stroke-width="1.6"
            stroke-dasharray="5,3"
          />
          <text
            x="553"
            y="78.5"
            text-anchor="middle"
            font-family="ui-sans-serif, system-ui, PingFang SC, sans-serif"
            font-size="15"
            font-weight="700"
            fill="#184bd7"
          >
            可进化造题蓝图
          </text>
        </g>

        <!-- Connectors Row 1 <-> Row 2 -->
        <line x1="177" y1="102" x2="177" y2="136" stroke="#2f64ea" stroke-width="1.8" marker-end="url(#ha-blue)" />
        <path
          d="M 272 139 L 272 128 Q 272 123 277 123 L 469 123 Q 474 123 474 118 L 474 107"
          fill="none"
          stroke="#0f766e"
          stroke-width="1.6"
          marker-start="url(#ha-teal)"
          marker-end="url(#ha-teal)"
        />

        <!-- ROW 2: Meta Agent <-> 三层知识库 -->
        <g filter="url(#home-arch-shadow)">
          <rect x="44" y="144" width="266" height="56" rx="10" fill="#f0fdfa" stroke="#0f766e" stroke-width="1.7" />
          <g
            transform="translate(70, 163)"
            fill="none"
            stroke="#0f766e"
            stroke-width="1.7"
            stroke-linecap="round"
            stroke-linejoin="round"
          >
            <path d="M 9 1 L 11 7 L 17 9 L 11 11 L 9 17 L 7 11 L 1 9 L 7 7 Z" />
          </g>
          <text
            x="104"
            y="177.5"
            font-family="ui-sans-serif, system-ui, PingFang SC, sans-serif"
            font-size="15"
            font-weight="700"
            fill="#0f766e"
          >
            流程进化 Meta Agent
          </text>
        </g>

        <line
          x1="318"
          y1="172"
          x2="398"
          y2="172"
          stroke="#0f766e"
          stroke-width="1.7"
          marker-start="url(#ha-teal)"
          marker-end="url(#ha-teal)"
        />

        <g filter="url(#home-arch-shadow)">
          <rect x="406" y="144" width="294" height="56" rx="10" fill="#ffffff" stroke="#5eead4" stroke-width="1.6" />
          <g
            transform="translate(500, 162)"
            fill="none"
            stroke="#0f766e"
            stroke-width="1.6"
            stroke-linecap="round"
            stroke-linejoin="round"
          >
            <ellipse cx="9" cy="4" rx="7" ry="2.8" />
            <path d="M 2 4 v 10 c 0 1.6 3.1 2.8 7 2.8 s 7 -1.2 7 -2.8 v -10" />
            <path d="M 2 9 c 0 1.6 3.1 2.8 7 2.8 s 7 -1.2 7 -2.8" />
          </g>
          <text
            x="530"
            y="177.5"
            font-family="ui-sans-serif, system-ui, PingFang SC, sans-serif"
            font-size="15"
            font-weight="700"
            fill="#0f766e"
          >
            三层知识库
          </text>
        </g>

        <!-- Connector Row 2 -> Row 3 -->
        <line x1="177" y1="200" x2="177" y2="232" stroke="#0f766e" stroke-width="1.8" marker-end="url(#ha-teal)" />

        <!-- ROW 3: Parallel Synthesis Pipeline (Clearly stepped 3-lane stack + fan-out) -->
        <rect x="44" y="238" width="656" height="106" rx="11" fill="#f8fafc" stroke="#dbe3ee" stroke-width="1.2" />
        <text
          x="60"
          y="257"
          font-family="ui-sans-serif, system-ui, PingFang SC, sans-serif"
          font-size="11.5"
          font-weight="600"
          fill="#64748b"
        >
          并行造题流水线
        </text>
        <text
          x="684"
          y="257"
          text-anchor="end"
          font-family="ui-sans-serif, system-ui, PingFang SC, sans-serif"
          font-size="11.5"
          font-weight="700"
          fill="#184bd7"
        >
          ×N 多题并行合成
        </text>

        <!-- Serial prep -->
        <rect x="58" y="278" width="96" height="40" rx="7" fill="#ffffff" stroke="#94a3b8" stroke-width="1.3" />
        <text
          x="106"
          y="302.5"
          text-anchor="middle"
          font-family="ui-sans-serif, system-ui, PingFang SC, sans-serif"
          font-size="12.5"
          font-weight="700"
          fill="#0f172a"
        >
          清洗与挖题
        </text>

        <!-- 1-to-3 Fan-out Fork into 3 Parallel Lanes -->
        <line x1="154" y1="298" x2="168" y2="298" stroke="#477dfb" stroke-width="1.5" />
        <path
          d="M 168 298 L 168 290 Q 168 286 172 286 L 185 286"
          fill="none"
          stroke="#2f64ea"
          stroke-width="1.5"
          marker-end="url(#ha-blue-sm)"
        />
        <path
          d="M 168 298 L 168 312 Q 168 316 172 316 L 194 316"
          fill="none"
          stroke="#477dfb"
          stroke-width="1.4"
          marker-end="url(#ha-blue-sm)"
        />
        <path
          d="M 168 298 L 168 322 Q 168 326 172 326 L 203 326"
          fill="none"
          stroke="#7aa2f7"
          stroke-width="1.3"
          marker-end="url(#ha-blue-sm)"
        />

        <!-- Lane N (Back) -->
        <rect x="210" y="286" width="474" height="44" rx="8" fill="#e8f0fe" stroke="#93c5fd" stroke-width="1.2" />
        <!-- Lane 2 (Middle) -->
        <rect x="201" y="276" width="474" height="44" rx="8" fill="#f5f8ff" stroke="#7aa2f7" stroke-width="1.3" />
        <!-- Lane 1 (Front) -->
        <rect x="192" y="266" width="474" height="44" rx="8" fill="#ffffff" stroke="#2f64ea" stroke-width="1.5" />

        <rect x="202" y="273" width="96" height="30" rx="6" fill="#f1f5fe" stroke="#c9dafa" stroke-width="1" />
        <text
          x="250"
          y="292.5"
          text-anchor="middle"
          font-family="ui-sans-serif, system-ui, PingFang SC, sans-serif"
          font-size="12"
          font-weight="700"
          fill="#153da9"
        >
          设计题面
        </text>

        <text x="307" y="292" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#94a3b8">
          →
        </text>

        <rect x="316" y="273" width="104" height="30" rx="6" fill="#f1f5fe" stroke="#c9dafa" stroke-width="1" />
        <text
          x="368"
          y="292.5"
          text-anchor="middle"
          font-family="ui-sans-serif, system-ui, PingFang SC, sans-serif"
          font-size="12"
          font-weight="700"
          fill="#153da9"
        >
          构建判分器
        </text>

        <text x="429" y="292" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#94a3b8">
          →
        </text>

        <rect x="438" y="273" width="96" height="30" rx="6" fill="#f1f5fe" stroke="#c9dafa" stroke-width="1" />
        <text
          x="486"
          y="292.5"
          text-anchor="middle"
          font-family="ui-sans-serif, system-ui, PingFang SC, sans-serif"
          font-size="12"
          font-weight="700"
          fill="#153da9"
        >
          封装环境
        </text>

        <text x="543" y="292" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#0f766e">
          →
        </text>

        <rect x="552" y="273" width="104" height="30" rx="6" fill="#f0fdfa" stroke="#5eead4" stroke-width="1.1" />
        <text
          x="604"
          y="292.5"
          text-anchor="middle"
          font-family="ui-sans-serif, system-ui, PingFang SC, sans-serif"
          font-size="12"
          font-weight="700"
          fill="#0f766e"
        >
          校准自审
        </text>

        <!-- Connector Row 3 -> Row 4 -->
        <line x1="177" y1="344" x2="177" y2="374" stroke="#64748b" stroke-width="1.8" marker-end="url(#ha-slate)" />

        <!-- ROW 4: 新生成 Benchmark -> 独立偏序 Judge -->
        <g filter="url(#home-arch-shadow)">
          <rect x="44" y="380" width="266" height="56" rx="10" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.5" />
          <text
            x="177"
            y="413.5"
            text-anchor="middle"
            font-family="ui-sans-serif, system-ui, PingFang SC, sans-serif"
            font-size="15"
            font-weight="700"
            fill="#0f172a"
          >
            新生成 Benchmark
          </text>
        </g>

        <line x1="310" y1="408" x2="398" y2="408" stroke="#b45309" stroke-width="1.8" marker-end="url(#ha-amber)" />

        <g filter="url(#home-arch-shadow)">
          <rect x="406" y="380" width="294" height="56" rx="10" fill="#fffbeb" stroke="#f59e0b" stroke-width="1.6" />
          <g
            transform="translate(480, 398)"
            fill="none"
            stroke="#b45309"
            stroke-width="1.7"
            stroke-linecap="round"
            stroke-linejoin="round"
          >
            <rect x="2" y="8" width="14" height="10" rx="2" />
            <path d="M 5 8 V 5.5 a 4 4 0 0 1 8 0 V 8" />
          </g>
          <text
            x="510"
            y="413.5"
            font-family="ui-sans-serif, system-ui, PingFang SC, sans-serif"
            font-size="15"
            font-weight="700"
            fill="#92400e"
          >
            独立偏序 Judge
          </text>
        </g>

        <!-- Outer Closed-Loop Feedback Rail -->
        <path
          d="M 700 408 L 774 408 Q 788 408 788 394 L 788 30 Q 788 16 774 16 L 191 16 Q 177 16 177 30 L 177 38"
          fill="none"
          stroke="#2f64ea"
          stroke-width="2"
          marker-end="url(#ha-blue)"
        />
        <rect x="724" y="190" width="128" height="54" rx="9" fill="#f1f5fe" stroke="#aac4f8" stroke-width="1.2" />
        <text
          x="788"
          y="213"
          text-anchor="middle"
          font-family="ui-sans-serif, system-ui, PingFang SC, sans-serif"
          font-size="12"
          font-weight="700"
          fill="#184bd7"
        >
          偏序定位与诊断
        </text>
        <text
          x="788"
          y="232"
          text-anchor="middle"
          font-family="ui-sans-serif, system-ui, PingFang SC, sans-serif"
          font-size="11.5"
          font-weight="600"
          fill="#153da9"
        >
          驱动下一轮进化
        </text>
      </svg>
    </div>
  </section>
</template>
