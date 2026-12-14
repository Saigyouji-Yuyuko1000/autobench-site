<template>
  <section id="architecture" class="mt-14 scroll-mt-20">
    <div class="border-b border-gray-200 pb-3 dark:border-gray-800">
      <h2 class="text-xl font-semibold tracking-tight text-gray-950 dark:text-white">
        整体架构
      </h2>
    </div>

    <div class="mt-5 overflow-hidden rounded-xl border border-gray-200 bg-white shadow-2xs dark:border-gray-800">
      <svg
        viewBox="0 0 880 384"
        xmlns="http://www.w3.org/2000/svg"
        role="img"
        aria-label="AutoBench 整体架构与造题流程进化闭环图"
        class="block h-auto w-full"
      >
        <defs>
          <filter id="home-arch-shadow" x="-6%" y="-12%" width="112%" height="130%">
            <feDropShadow dx="0" dy="2" stdDeviation="2.8" flood-color="#0f172a" flood-opacity="0.06" />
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

        <rect x="0.5" y="0.5" width="879" height="383" rx="10" fill="#ffffff" />

        <!-- ROW 1: Top-level Sole Orchestrator -->
        <g filter="url(#home-arch-shadow)">
          <rect x="242" y="24" width="248" height="44" rx="9" fill="#184bd7" />
          <g
            transform="translate(267, 36)"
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
            x="297"
            y="51"
            font-family="ui-sans-serif, system-ui, PingFang SC, sans-serif"
            font-size="14.5"
            font-weight="700"
            fill="#ffffff"
          >
            顶层编排 Super Agent
          </text>
        </g>

        <!-- Super Agent -> Meta Agent -->
        <line x1="366" y1="68" x2="366" y2="96" stroke="#2f64ea" stroke-width="1.8" marker-end="url(#ha-blue)" />

        <!-- ROW 2: 三层知识库 <-> 流程进化 Meta Agent -> 可进化造题蓝图 -->
        <g filter="url(#home-arch-shadow)">
          <rect x="34" y="102" width="166" height="44" rx="9" fill="#ffffff" stroke="#5eead4" stroke-width="1.5" />
          <g
            transform="translate(66, 114)"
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
            x="93"
            y="129"
            font-family="ui-sans-serif, system-ui, PingFang SC, sans-serif"
            font-size="14.5"
            font-weight="700"
            fill="#0f766e"
          >
            三层知识库
          </text>
        </g>

        <line
          x1="207"
          y1="124"
          x2="236"
          y2="124"
          stroke="#0f766e"
          stroke-width="1.7"
          marker-start="url(#ha-teal)"
          marker-end="url(#ha-teal)"
        />

        <g filter="url(#home-arch-shadow)">
          <rect x="242" y="102" width="248" height="44" rx="9" fill="#f0fdfa" stroke="#0f766e" stroke-width="1.6" />
          <g
            transform="translate(271, 115)"
            fill="none"
            stroke="#0f766e"
            stroke-width="1.7"
            stroke-linecap="round"
            stroke-linejoin="round"
          >
            <path d="M 9 1 L 11 7 L 17 9 L 11 11 L 9 17 L 7 11 L 1 9 L 7 7 Z" />
          </g>
          <text
            x="299"
            y="129"
            font-family="ui-sans-serif, system-ui, PingFang SC, sans-serif"
            font-size="14.5"
            font-weight="700"
            fill="#0f766e"
          >
            流程进化 Meta Agent
          </text>
        </g>

        <line x1="490" y1="124" x2="524" y2="124" stroke="#2f64ea" stroke-width="1.7" marker-end="url(#ha-blue)" />

        <g filter="url(#home-arch-shadow)">
          <rect
            x="532"
            y="102"
            width="166"
            height="44"
            rx="9"
            fill="#f8fafe"
            stroke="#477dfb"
            stroke-width="1.6"
            stroke-dasharray="5,3"
          />
          <text
            x="615"
            y="129"
            text-anchor="middle"
            font-family="ui-sans-serif, system-ui, PingFang SC, sans-serif"
            font-size="14.5"
            font-weight="700"
            fill="#184bd7"
          >
            可进化造题蓝图
          </text>
        </g>

        <!-- 可进化造题蓝图 -> 并行造题流水线 -->
        <line x1="615" y1="146" x2="615" y2="174" stroke="#2f64ea" stroke-width="1.8" marker-end="url(#ha-blue)" />

        <!-- ROW 3: 并行造题流水线 -->
        <rect x="34" y="180" width="664" height="104" rx="11" fill="#f8fafc" stroke="#dbe3ee" stroke-width="1.2" />
        <text
          x="50"
          y="198"
          font-family="ui-sans-serif, system-ui, PingFang SC, sans-serif"
          font-size="11.5"
          font-weight="600"
          fill="#64748b"
        >
          并行造题流水线
        </text>
        <text
          x="682"
          y="198"
          text-anchor="end"
          font-family="ui-sans-serif, system-ui, PingFang SC, sans-serif"
          font-size="11.5"
          font-weight="700"
          fill="#184bd7"
        >
          ×N 多题并行合成
        </text>

        <!-- Serial prep -->
        <rect x="50" y="219" width="96" height="40" rx="7" fill="#ffffff" stroke="#94a3b8" stroke-width="1.3" />
        <text
          x="98"
          y="243.5"
          text-anchor="middle"
          font-family="ui-sans-serif, system-ui, PingFang SC, sans-serif"
          font-size="12.5"
          font-weight="700"
          fill="#0f172a"
        >
          清洗与挖题
        </text>

        <!-- 1-to-3 Fan-out Fork into 3 Parallel Lanes -->
        <line x1="146" y1="239" x2="160" y2="239" stroke="#477dfb" stroke-width="1.5" />
        <path
          d="M 160 239 L 160 232 Q 160 228 164 228 L 180 228"
          fill="none"
          stroke="#2f64ea"
          stroke-width="1.5"
          marker-end="url(#ha-blue-sm)"
        />
        <path
          d="M 160 239 L 160 253 Q 160 257 164 257 L 189 257"
          fill="none"
          stroke="#477dfb"
          stroke-width="1.4"
          marker-end="url(#ha-blue-sm)"
        />
        <path
          d="M 160 239 L 160 263 Q 160 267 164 267 L 198 267"
          fill="none"
          stroke="#7aa2f7"
          stroke-width="1.3"
          marker-end="url(#ha-blue-sm)"
        />

        <!-- 3 Clearly Stepped Parallel Lanes -->
        <rect x="206" y="228" width="476" height="42" rx="8" fill="#e8f0fe" stroke="#93c5fd" stroke-width="1.2" />
        <rect x="197" y="218" width="476" height="42" rx="8" fill="#f5f8ff" stroke="#7aa2f7" stroke-width="1.3" />
        <rect x="188" y="208" width="476" height="42" rx="8" fill="#ffffff" stroke="#2f64ea" stroke-width="1.5" />

        <rect x="198" y="214" width="96" height="30" rx="6" fill="#f1f5fe" stroke="#c9dafa" stroke-width="1" />
        <text
          x="246"
          y="233.5"
          text-anchor="middle"
          font-family="ui-sans-serif, system-ui, PingFang SC, sans-serif"
          font-size="12"
          font-weight="700"
          fill="#153da9"
        >
          设计题面
        </text>

        <text x="303" y="233" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#94a3b8">
          →
        </text>

        <rect x="312" y="214" width="104" height="30" rx="6" fill="#f1f5fe" stroke="#c9dafa" stroke-width="1" />
        <text
          x="364"
          y="233.5"
          text-anchor="middle"
          font-family="ui-sans-serif, system-ui, PingFang SC, sans-serif"
          font-size="12"
          font-weight="700"
          fill="#153da9"
        >
          构建判分器
        </text>

        <text x="425" y="233" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#94a3b8">
          →
        </text>

        <rect x="434" y="214" width="96" height="30" rx="6" fill="#f1f5fe" stroke="#c9dafa" stroke-width="1" />
        <text
          x="482"
          y="233.5"
          text-anchor="middle"
          font-family="ui-sans-serif, system-ui, PingFang SC, sans-serif"
          font-size="12"
          font-weight="700"
          fill="#153da9"
        >
          封装环境
        </text>

        <text x="539" y="233" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#0f766e">
          →
        </text>

        <rect x="548" y="214" width="106" height="30" rx="6" fill="#f0fdfa" stroke="#5eead4" stroke-width="1.1" />
        <text
          x="601"
          y="233.5"
          text-anchor="middle"
          font-family="ui-sans-serif, system-ui, PingFang SC, sans-serif"
          font-size="12"
          font-weight="700"
          fill="#0f766e"
        >
          校准自审
        </text>

        <!-- Pipeline -> 新生成 Benchmark -->
        <line x1="186" y1="284" x2="186" y2="310" stroke="#64748b" stroke-width="1.8" marker-end="url(#ha-slate)" />

        <!-- ROW 4: 新生成 Benchmark -> 独立偏序 Judge -->
        <g filter="url(#home-arch-shadow)">
          <rect x="34" y="316" width="304" height="44" rx="9" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.5" />
          <text
            x="186"
            y="343"
            text-anchor="middle"
            font-family="ui-sans-serif, system-ui, PingFang SC, sans-serif"
            font-size="14.5"
            font-weight="700"
            fill="#0f172a"
          >
            新生成 Benchmark
          </text>
        </g>

        <line x1="338" y1="338" x2="386" y2="338" stroke="#b45309" stroke-width="1.8" marker-end="url(#ha-amber)" />

        <g filter="url(#home-arch-shadow)">
          <rect x="394" y="316" width="304" height="44" rx="9" fill="#fffbeb" stroke="#f59e0b" stroke-width="1.6" />
          <g
            transform="translate(475, 328)"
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
            x="504"
            y="343"
            font-family="ui-sans-serif, system-ui, PingFang SC, sans-serif"
            font-size="14.5"
            font-weight="700"
            fill="#92400e"
          >
            独立偏序 Judge
          </text>
        </g>

        <!-- Outer Closed-Loop Feedback Rail: Judge -> directly into Super Agent right edge -->
        <path
          d="M 698 338 L 768 338 Q 782 338 782 324 L 782 60 Q 782 46 768 46 L 498 46"
          fill="none"
          stroke="#2f64ea"
          stroke-width="2"
          marker-end="url(#ha-blue)"
        />
        <rect x="720" y="167" width="124" height="50" rx="9" fill="#f1f5fe" stroke="#aac4f8" stroke-width="1.2" />
        <text
          x="782"
          y="188"
          text-anchor="middle"
          font-family="ui-sans-serif, system-ui, PingFang SC, sans-serif"
          font-size="12"
          font-weight="700"
          fill="#184bd7"
        >
          偏序定位与诊断
        </text>
        <text
          x="782"
          y="206"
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
