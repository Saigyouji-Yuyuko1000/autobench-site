<template>
  <section id="architecture" class="mt-14 scroll-mt-20">
    <div class="border-b border-gray-200 pb-3 dark:border-gray-800">
      <h2 class="text-xl font-semibold tracking-tight text-gray-950 dark:text-white">
        整体架构
      </h2>
    </div>

    <div class="mt-5 overflow-hidden rounded-xl border border-gray-200 bg-white shadow-2xs dark:border-gray-800">
      <svg
        viewBox="0 0 880 564"
        xmlns="http://www.w3.org/2000/svg"
        role="img"
        aria-label="AutoBench 整体系统与造题过程进化闭环架构图"
        class="block h-auto w-full"
      >
        <defs>
          <filter id="home-arch-shadow" x="-6%" y="-8%" width="112%" height="122%">
            <feDropShadow dx="0" dy="2.5" stdDeviation="3.5" flood-color="#0f172a" flood-opacity="0.065" />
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

        <rect x="0.5" y="0.5" width="879" height="563" rx="10" fill="#ffffff" />

        <!-- Layer guide bands -->
        <rect x="24" y="34" width="746" height="104" rx="11" fill="#f8fafc" stroke="#e2e8f0" stroke-width="1" />
        <text
          x="40"
          y="52"
          font-family="ui-monospace, Menlo, monospace"
          font-size="10"
          font-weight="600"
          fill="#64748b"
          letter-spacing="0.06em"
        >
          ORCHESTRATION · 顶层总控
        </text>

        <rect x="24" y="166" width="746" height="96" rx="11" fill="#f0fdfa" stroke="#ccfbf1" stroke-width="1.1" />
        <text
          x="40"
          y="184"
          font-family="ui-monospace, Menlo, monospace"
          font-size="10"
          font-weight="600"
          fill="#0f766e"
          letter-spacing="0.06em"
        >
          META ARCHITECT · 进化造题过程
        </text>

        <rect x="24" y="290" width="746" height="132" rx="11" fill="#f8fafc" stroke="#dbe3ee" stroke-width="1.1" />
        <text
          x="40"
          y="308"
          font-family="ui-monospace, Menlo, monospace"
          font-size="10"
          font-weight="600"
          fill="#64748b"
          letter-spacing="0.06em"
        >
          HARBOR SYNTHESIS PIPELINE · 并行造题流水线
        </text>

        <!-- ROW 1: Super Agent <-> Textual Spec -->
        <g filter="url(#home-arch-shadow)">
          <rect x="42" y="60" width="276" height="64" rx="9" fill="#184bd7" />
          <g
            transform="translate(58, 81)"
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
            x="90"
            y="88"
            font-family="ui-sans-serif, system-ui, PingFang SC, sans-serif"
            font-size="15.5"
            font-weight="700"
            fill="#ffffff"
          >
            Super Agent
          </text>
          <text
            x="90"
            y="109"
            font-family="ui-sans-serif, system-ui, PingFang SC, sans-serif"
            font-size="11.2"
            fill="#dce7ff"
          >
            自由输入 · 轮次存档 · 容器隔离
          </text>
        </g>

        <g>
          <rect
            x="408"
            y="56"
            width="344"
            height="72"
            rx="9"
            fill="#ffffff"
            stroke="#7aa2f7"
            stroke-width="1.5"
            stroke-dasharray="5,3"
          />
          <text
            x="426"
            y="81"
            font-family="ui-sans-serif, system-ui, PingFang SC, sans-serif"
            font-size="13.2"
            font-weight="700"
            fill="#1e293b"
          >
            Textual Spec · 纯文本开放积木
          </text>
          <rect x="426" y="94" width="72" height="22" rx="4" fill="#f1f5f9" />
          <text
            x="462"
            y="109"
            text-anchor="middle"
            font-family="ui-sans-serif, system-ui, PingFang SC, sans-serif"
            font-size="10.5"
            font-weight="600"
            fill="#475569"
          >
            清洗与挖题
          </text>
          <rect x="504" y="94" width="74" height="22" rx="4" fill="#f1f5fe" />
          <text
            x="541"
            y="109"
            text-anchor="middle"
            font-family="ui-sans-serif, system-ui, PingFang SC, sans-serif"
            font-size="10.5"
            font-weight="600"
            fill="#184bd7"
          >
            题面与判分
          </text>
          <rect x="584" y="94" width="72" height="22" rx="4" fill="#f1f5fe" />
          <text
            x="620"
            y="109"
            text-anchor="middle"
            font-family="ui-sans-serif, system-ui, PingFang SC, sans-serif"
            font-size="10.5"
            font-weight="600"
            fill="#184bd7"
          >
            环境封装
          </text>
          <rect x="662" y="94" width="74" height="22" rx="4" fill="#f0fdfa" />
          <text
            x="699"
            y="109"
            text-anchor="middle"
            font-family="ui-sans-serif, system-ui, PingFang SC, sans-serif"
            font-size="10.5"
            font-weight="600"
            fill="#0f766e"
          >
            校准与自审
          </text>
        </g>

        <line
          x1="322"
          y1="92"
          x2="402"
          y2="92"
          stroke="#2f64ea"
          stroke-width="1.6"
          marker-start="url(#ha-blue)"
          marker-end="url(#ha-blue)"
        />
        <text
          x="362"
          y="83"
          text-anchor="middle"
          font-family="ui-sans-serif, system-ui, PingFang SC, sans-serif"
          font-size="10.8"
          font-weight="600"
          fill="#153da9"
        >
          快照 / 核验
        </text>

        <!-- ROW 2: Meta Agent <-> Knowledge Base -->
        <g filter="url(#home-arch-shadow)">
          <rect x="42" y="192" width="356" height="58" rx="9" fill="#ffffff" stroke="#0f766e" stroke-width="1.8" />
          <g
            transform="translate(58, 211)"
            fill="none"
            stroke="#0f766e"
            stroke-width="1.7"
            stroke-linecap="round"
            stroke-linejoin="round"
          >
            <path d="M 9 1 L 11 7 L 17 9 L 11 11 L 9 17 L 7 11 L 1 9 L 7 7 Z" />
          </g>
          <text
            x="86"
            y="216"
            font-family="ui-sans-serif, system-ui, PingFang SC, sans-serif"
            font-size="14"
            font-weight="700"
            fill="#0f766e"
          >
            Meta Agent · 建链与进化造题过程
          </text>
          <text
            x="86"
            y="236"
            font-family="ui-sans-serif, system-ui, PingFang SC, sans-serif"
            font-size="11"
            fill="#115e59"
          >
            V0 初建流水线 · V1+ 看诊断改写造题流程与方法
          </text>
        </g>

        <g>
          <rect x="480" y="192" width="272" height="58" rx="9" fill="#ffffff" stroke="#5eead4" stroke-width="1.5" />
          <g
            transform="translate(496, 210)"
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
            x="524"
            y="216"
            font-family="ui-sans-serif, system-ui, PingFang SC, sans-serif"
            font-size="13.2"
            font-weight="700"
            fill="#0f766e"
          >
            三层知识库
          </text>
          <text
            x="524"
            y="236"
            font-family="ui-sans-serif, system-ui, PingFang SC, sans-serif"
            font-size="11"
            fill="#115e59"
          >
            Metadata 图谱 · 深读 Notes · 原始论文
          </text>
        </g>

        <line
          x1="402"
          y1="221"
          x2="474"
          y2="221"
          stroke="#0f766e"
          stroke-width="1.6"
          marker-start="url(#ha-teal)"
          marker-end="url(#ha-teal)"
        />
        <text
          x="438"
          y="213"
          text-anchor="middle"
          font-family="ui-sans-serif, system-ui, PingFang SC, sans-serif"
          font-size="10.5"
          font-weight="600"
          fill="#0f766e"
        >
          检索
        </text>

        <!-- Connectors Row 1 <-> Row 2 -->
        <line x1="216" y1="124" x2="216" y2="186" stroke="#2f64ea" stroke-width="1.8" marker-end="url(#ha-blue)" />
        <rect x="114" y="142" width="204" height="19" rx="4" fill="#ffffff" />
        <text
          x="216"
          y="155"
          text-anchor="middle"
          font-family="ui-sans-serif, system-ui, PingFang SC, sans-serif"
          font-size="10.6"
          font-weight="600"
          fill="#184bd7"
        >
          交付偏序定位 + 诊断报告与轨迹
        </text>

        <path
          d="M 374 192 C 374 152, 524 160, 524 134"
          fill="none"
          stroke="#0f766e"
          stroke-width="1.6"
          marker-start="url(#ha-teal)"
          marker-end="url(#ha-teal)"
        />
        <rect x="418" y="142" width="134" height="19" rx="4" fill="#ffffff" />
        <text
          x="485"
          y="155"
          text-anchor="middle"
          font-family="ui-sans-serif, system-ui, PingFang SC, sans-serif"
          font-size="10.6"
          font-weight="600"
          fill="#0f766e"
        >
          V0 读框 / V1+ 修订
        </text>

        <!-- Connector Row 2 -> Row 3 -->
        <line x1="168" y1="250" x2="168" y2="286" stroke="#0f766e" stroke-width="1.9" marker-end="url(#ha-teal)" />
        <rect x="180" y="266" width="214" height="18" rx="4" fill="#ffffff" />
        <text
          x="287"
          y="279"
          text-anchor="middle"
          font-family="ui-sans-serif, system-ui, PingFang SC, sans-serif"
          font-size="10.6"
          font-weight="700"
          fill="#0f766e"
        >
          先 1 题试跑验证 → 并行铺开生产
        </text>

        <!-- ROW 3: Parallel Pipeline -->
        <rect x="42" y="324" width="146" height="60" rx="8" fill="#ffffff" stroke="#64748b" stroke-width="1.4" />
        <text
          x="115"
          y="349"
          text-anchor="middle"
          font-family="ui-sans-serif, system-ui, PingFang SC, sans-serif"
          font-size="12.2"
          font-weight="700"
          fill="#0f172a"
        >
          数据清洗 &amp; 挖题
        </text>
        <text
          x="115"
          y="368"
          text-anchor="middle"
          font-family="ui-sans-serif, system-ui, PingFang SC, sans-serif"
          font-size="10.2"
          fill="#475569"
        >
          提取候选任务池
        </text>

        <line x1="188" y1="354" x2="222" y2="354" stroke="#2f64ea" stroke-width="1.6" marker-end="url(#ha-blue)" />

        <rect x="240" y="332" width="510" height="60" rx="8" fill="#e2e8f0" stroke="#cbd5e1" stroke-width="1" />
        <rect x="234" y="326" width="510" height="60" rx="8" fill="#f1f5f9" stroke="#aac4f8" stroke-width="1.1" />
        <rect x="228" y="320" width="510" height="60" rx="8" fill="#ffffff" stroke="#2f64ea" stroke-width="1.5" />

        <rect x="640" y="309" width="90" height="19" rx="9" fill="#184bd7" />
        <text
          x="685"
          y="322"
          text-anchor="middle"
          font-family="ui-sans-serif, system-ui, PingFang SC, sans-serif"
          font-size="10"
          font-weight="700"
          fill="#ffffff"
        >
          ×N 并行合成
        </text>

        <rect x="242" y="332" width="106" height="36" rx="6" fill="#f1f5fe" stroke="#c9dafa" stroke-width="1" />
        <text
          x="295"
          y="354"
          text-anchor="middle"
          font-family="ui-sans-serif, system-ui, PingFang SC, sans-serif"
          font-size="11.4"
          font-weight="700"
          fill="#153da9"
        >
          编写题面
        </text>

        <rect x="362" y="332" width="120" height="36" rx="6" fill="#f1f5fe" stroke="#c9dafa" stroke-width="1" />
        <text
          x="422"
          y="354"
          text-anchor="middle"
          font-family="ui-sans-serif, system-ui, PingFang SC, sans-serif"
          font-size="11.4"
          font-weight="700"
          fill="#153da9"
        >
          判分器 / 参考解
        </text>

        <rect x="496" y="332" width="106" height="36" rx="6" fill="#f1f5fe" stroke="#c9dafa" stroke-width="1" />
        <text
          x="549"
          y="354"
          text-anchor="middle"
          font-family="ui-sans-serif, system-ui, PingFang SC, sans-serif"
          font-size="11.4"
          font-weight="700"
          fill="#153da9"
        >
          容器环境
        </text>

        <rect x="616" y="332" width="108" height="36" rx="6" fill="#f0fdfa" stroke="#5eead4" stroke-width="1.1" />
        <text
          x="670"
          y="354"
          text-anchor="middle"
          font-family="ui-sans-serif, system-ui, PingFang SC, sans-serif"
          font-size="11.4"
          font-weight="700"
          fill="#0f766e"
        >
          校准 &amp; 自审
        </text>

        <text x="355" y="354" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">
          ⇄
        </text>
        <text x="489" y="354" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">
          ⇄
        </text>
        <text x="609" y="354" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#0f766e">
          ⇄
        </text>

        <rect x="228" y="397" width="510" height="18" rx="9" fill="#fffbeb" stroke="#fde68a" stroke-width="0.9" />
        <text
          x="483"
          y="409.5"
          text-anchor="middle"
          font-family="ui-sans-serif, system-ui, PingFang SC, sans-serif"
          font-size="10.1"
          font-weight="600"
          fill="#92400e"
        >
          ↺ 清洗、出题、判分与并行拓扑全部写成纯文本，让“造 Bench 的过程”本身可持续进化
        </text>

        <!-- ROW 4: Published Benchmark -> Independent Judge -->
        <line x1="186" y1="422" x2="186" y2="462" stroke="#64748b" stroke-width="1.7" marker-end="url(#ha-slate)" />
        <text
          x="198"
          y="446"
          font-family="ui-sans-serif, system-ui, PingFang SC, sans-serif"
          font-size="10.8"
          font-weight="600"
          fill="#475569"
        >
          按轮归档 Harbor 1.0 (V0 → Vt)
        </text>

        <rect x="42" y="468" width="286" height="72" rx="9" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.4" />
        <text
          x="60"
          y="495"
          font-family="ui-sans-serif, system-ui, PingFang SC, sans-serif"
          font-size="13.2"
          font-weight="700"
          fill="#0f172a"
        >
          发布态 Harbor Bench · 第 t 轮
        </text>
        <text
          x="60"
          y="518"
          font-family="ui-sans-serif, system-ui, PingFang SC, sans-serif"
          font-size="11.1"
          fill="#64748b"
        >
          每轮产物独立存档，方便回退与跨轮对照
        </text>

        <line x1="328" y1="504" x2="416" y2="504" stroke="#b45309" stroke-width="1.8" marker-end="url(#ha-amber)" />
        <text
          x="372"
          y="495"
          text-anchor="middle"
          font-family="ui-sans-serif, system-ui, PingFang SC, sans-serif"
          font-size="10.8"
          font-weight="600"
          fill="#b45309"
        >
          隔离交付
        </text>

        <g filter="url(#home-arch-shadow)">
          <rect x="422" y="468" width="330" height="72" rx="9" fill="#fffbeb" stroke="#f59e0b" stroke-width="1.5" />
          <g
            transform="translate(440, 491)"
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
            x="468"
            y="495"
            font-family="ui-sans-serif, system-ui, PingFang SC, sans-serif"
            font-size="13.8"
            font-weight="700"
            fill="#92400e"
          >
            独立偏序 Judge · 每轮全新实例
          </text>
          <text
            x="468"
            y="518"
            font-family="ui-sans-serif, system-ui, PingFang SC, sans-serif"
            font-size="11"
            fill="#78350f"
          >
            评审总纲 + 评审 Notes · 插入各领域偏序列表
          </text>
        </g>

        <!-- Outer Closed-Loop Feedback Rail -->
        <path
          d="M 752 504 L 814 504 Q 828 504 828 490 L 828 28 Q 828 14 814 14 L 254 14 Q 240 14 240 28 L 240 54"
          fill="none"
          stroke="#2f64ea"
          stroke-width="2"
          marker-end="url(#ha-blue)"
        />
        <rect x="782" y="218" width="88" height="84" rx="7" fill="#f1f5fe" stroke="#aac4f8" stroke-width="1.1" />
        <text
          x="826"
          y="241"
          text-anchor="middle"
          font-family="ui-sans-serif, system-ui, PingFang SC, sans-serif"
          font-size="11"
          font-weight="700"
          fill="#184bd7"
        >
          序列位置
        </text>
        <text
          x="826"
          y="260"
          text-anchor="middle"
          font-family="ui-sans-serif, system-ui, PingFang SC, sans-serif"
          font-size="11"
          font-weight="700"
          fill="#184bd7"
        >
          + 诊断报告
        </text>
        <text
          x="826"
          y="279"
          text-anchor="middle"
          font-family="ui-sans-serif, system-ui, PingFang SC, sans-serif"
          font-size="10.2"
          font-weight="600"
          fill="#153da9"
        >
          流程变强沿用
        </text>
        <text
          x="826"
          y="294"
          text-anchor="middle"
          font-family="ui-sans-serif, system-ui, PingFang SC, sans-serif"
          font-size="10.2"
          font-weight="600"
          fill="#b45309"
        >
          改差建议回退
        </text>
      </svg>
    </div>
  </section>
</template>
