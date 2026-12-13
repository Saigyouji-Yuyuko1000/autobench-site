<script setup lang="ts">
import { computed, watchEffect } from "vue";
import { useRoute } from "vue-router";
import { findPostBySlug } from "../data/updates";
import Fig1Architecture from "../components/figures/Fig1Architecture.vue";
import Fig2KnowledgePyramid from "../components/figures/Fig2KnowledgePyramid.vue";
import Fig3JudgeLoop from "../components/figures/Fig3JudgeLoop.vue";

const route = useRoute();
const post = computed(() => findPostBySlug(String(route.params.slug || "")));

watchEffect(() => {
  if (post.value) {
    document.title = `${post.value.title} — AutoBench 更新日志`;
  }
});
</script>

<template>
  <div class="mx-auto w-full max-w-[760px] px-4 pt-9 pb-24 sm:px-6">
    <RouterLink
      to="/"
      class="mb-6 inline-flex items-center gap-1.5 text-[13.5px] text-gray-500 transition-colors hover:text-gray-950 dark:text-gray-400 dark:hover:text-white"
    >
      ← 返回任务板与更新日志
    </RouterLink>

    <div v-if="!post" class="py-16 text-center text-sm text-gray-500 dark:text-gray-400">
      未找到对应的更新日志。
    </div>

    <article v-else class="blog-prose">
      <header class="mb-9 border-b border-gray-200 pb-7 dark:border-gray-800">
        <p class="mono m-0 mb-2.5 text-xs font-semibold tracking-wider text-brand-600 dark:text-brand-400">
          UPDATE LOG · {{ post.date }}
        </p>
        <h1 class="m-0 mb-3.5 text-[28px] font-bold leading-tight tracking-tight text-gray-950 sm:text-[31px] dark:text-white">
          {{ post.title }}
        </h1>
        <p class="m-0 mb-4 text-base leading-relaxed text-gray-600 dark:text-gray-400">
          手工造一套高质量 Agent Benchmark 太慢，而且每换一个领域，整套清洗、搭环境和写测试的流程都得从头重设计。我们要做的不只是让 AI 造出一个靠谱的 Benchmark，更要让它「造 Benchmark 的过程本身」能基于真实反馈持续进化。
        </p>
        <div class="mono flex flex-wrap gap-x-4 gap-y-1 text-xs text-gray-500 dark:text-gray-400">
          <span>{{ post.author }}</span>
          <span>{{ post.date }}</span>
          <span>{{ post.readingTime }}</span>
        </div>
      </header>

      <!-- SECTION 1: OVERALL APPROACH -->
      <h2 id="vision">一、我们目前的整体思路</h2>

      <p>
        今天做 Agent 评测卡在两个地方：一是手工造一套高难度、环境隔离严谨的 Benchmark 极慢，换一个新领域就得人肉把数据清洗、环境构建和判分规则全部重设计一遍；二是 2026 年的多项公开审计已经实锤，哪怕是被旗舰模型发布会高频引用的明星 Benchmark，也普遍藏着大量坏题、判分误杀或作弊漏洞——例如
        <cite class="paper">Benchmarks' Last Exam</cite>
        逐题审计 8 个前沿 Bench 的 749 道题后确认 44.9% 存在实质缺陷，其中 71.7% 都在误杀好解；
        <cite class="paper">Epoch AI Benchmark Reviews</cite>
        把多个主流 Coding 与 Agent Bench 判为 Flawed；UC Berkeley 的
        <cite class="paper">BenchJack</cite>
        也在 10 个热门 Agent Bench 里自动扫出 219 处绕过漏洞。
      </p>

      <p>
        过去很多自动造榜工作把流水线写死成固定代码，能跑通单一赛道，却切不动领域、也没法越造越好。AutoBench 的核心思路是
        <strong>让 AI 造出靠谱的 Benchmark，并且让“造 Benchmark 的整个过程”本身可进化</strong>
        ——把整件事拆成<strong>三块彼此解耦的能力</strong>：<strong>知识库当外脑</strong>、<strong>可进化的纯文本造题流水线</strong>、<strong>独立的偏序 Judge 负责验收并检验流程有没有变强</strong>。
      </p>

      <!-- Figure 1 -->
      <figure>
        <div class="acl-canvas">
          <Fig1Architecture />
        </div>
        <figcaption>
          <strong>Figure 1: AutoBench 整体系统与“造题过程进化”闭环。</strong>Super Agent 做顶层编排、存档与容器物理隔离；Meta Agent 借助三层知识库持续改写纯文本造题流水线；每轮产出的 Harbor Benchmark 交给全新隔离的 Judge，在单轨偏序标尺中定位并输出诊断，检验这轮流程改动是否真的变强。
        </figcaption>
      </figure>

      <h3>1.1 知识库作为外脑：从原始论文到 Notes 再到 Metadata，造题与评审严格隔离</h3>
      <p>
        要让 AI 自动造好 Benchmark、还能把关质量，第一步是给它搭一个信息分层清晰且不会串线的“外脑”。我们的知识库自底向上逐层压缩：底层沉淀<strong>原始论文与开源资产</strong>；中层由精读提炼出 <strong>Notes 与实战经验</strong>，并按职能横向拆成<strong>造题 Notes</strong> 与<strong>评审 Notes</strong> 严格双向隔离；顶层再进一步浓缩为机器可读的 <strong>Metadata 与检索索引</strong>。Agent 查阅时正好自顶向下——先用极轻量的顶层 Metadata 秒级定位方向与管线，再按需下钻阅读对应视角的 Notes，必要时回溯底层原始论文，既不用每次从零摸黑调研，也杜绝“既当运动员又当裁判”的串线问题。
      </p>

      <!-- Figure 2 -->
      <figure>
        <div class="acl-canvas">
          <Fig2KnowledgePyramid />
        </div>
        <figcaption>
          <strong>Figure 2: 三层知识库金字塔。</strong>自底向上逐层浓缩：底层收录原始论文、代码与数据集；中层沉淀深读 Notes，并将造题视角与评审视角双向隔离；顶层提炼为机器可读的 Metadata 与检索索引，供 Agent 自顶向下快速定位并按需下钻。
        </figcaption>
      </figure>

      <h3>1.2 让“造 Benchmark 的过程”本身可进化，不做僵硬脚本</h3>
      <p>不同类型 Benchmark 的造题门道完全不同，没法用一套写死的脚本通吃所有赛道。举三个典型例子：</p>

      <ul>
        <li>
          <strong>表格问答 Table QA Bench</strong>：核心在于多路计算——造题时跑多路、解题时走单路。比如
          <cite class="paper">TableBench</cite>
          在定标答阶段并行跑 TCoT、SCoT、PoT 多路推理交叉校验，
          <cite class="paper">DAComp</cite>
          在造题时预先跑通多条合法分析路径并锁死数值锚点，而解题评测时模型只需单路走通其中一条合理路径，既防止标答出错，也不误杀等价解法。
        </li>
        <li>
          <strong>代码 Bench</strong>：要格外注重 environment 会不会泄漏。比如
          <cite class="paper">SWE-Gym</cite>
          与
          <cite class="paper">SWE-smith</cite>
          都暴露过容器内残留 <code>.git</code> 提交历史、Agent 直接翻日志抄答案的漏洞；
          <cite class="paper">Benchmarks' Last Exam</cite>
          与
          <cite class="paper">EnvAudit</cite>
          也实测出共享容器有 14.7% 的运行时绕过率，只有把解题容器与断网验测容器物理分离，才能把绕过率压低 5.5 倍。
        </li>
        <li>
          <strong>科研 Bench</strong>：不能对着原始文献直接硬编问答，通常要先设想真实科研业务场景、做好高层次的 design，再顺着这个 design 往下落题。比如
          <cite class="paper">AutoSciBench</cite>
          把造题显式拆成高层 Concept 设计与底层 Recipe 配方两层，先从文献和科研工作流提炼高层 design，再展开为具体的科学数据文件、执行环境与验证脚本。
        </li>
      </ul>

      <p>
        正因为每个领域的造题逻辑差异巨大，插件里刻意不写死僵硬的流程脚本：安全边界直接交给 Docker 和 Harbor 容器挂载保证；怎么清洗数据、怎么挖题、怎么搭环境和写判分器，全部写成纯文本规范 <code>Textual Spec</code>。每一轮结束后，Meta Agent 结合 Judge 诊断与真实轨迹，再去查外部知识库，直接改写和升级造题流程本身——进化的不只是某几道题，而是 AI 造 Benchmark 的整套方法与流水线。
      </p>

      <h3>1.3 Judge 升级：从“打绝对分”走向“锚点偏序插入闭环”</h3>
      <p>
        我们最近意识到一个关键问题：光给一个新 Bench 打出 <code>0.81</code> 这样的绝对分，既不好判断它在行业里到底算什么档位，也很难检验 Judge 自己稳不稳定。参考
        <cite class="paper">Benchmarks' Last Exam</cite>、<cite class="paper">Epoch AI Benchmark Reviews</cite>
        与
        <cite class="paper">BetterBench</cite>
        的审计思路，我们把 Judge 升级为<strong>「评审总纲打底 + 单轨锚点偏序插入」</strong>：
      </p>

      <ul>
        <li>
          <strong>评审总纲写死在提示词中</strong>：固定 <strong>50% 实跑检验 + 50% Multi-Agent Review</strong>。所有维度独立计分，单项失分只扣本项权重，不连带清零其他项；针对不同领域，支持通过 Auto Research 结合评审 Notes 同时挂多个可扩展槽位，加 1 个占 20%，多个平分 30% 上限。
        </li>
        <li>
          <strong>单轨锚点标尺：Reject 全量 vs. Accept 洁净</strong>：选一批公认已饱和或实锤重缺陷的公开 Benchmark，直接用<strong>完整全量集</strong>构成 <code>Reject</code> 区间；另一边基于
          <cite class="paper">Benchmarks' Last Exam</cite>
          的逐题代码审计把不干净的题全部剔除，保留高难且洁净的前沿子集构成 <code>Accept</code> 区间。同时我们也可以按「改进旧 Bench 论文」批量扩充天然偏序对，例如
          <cite class="paper">Platinum Benchmarks</cite>
          单篇人工清洗了 15 个经典 Bench，还有
          <cite class="paper">EvalPlus</cite>、<cite class="paper">SciCode-Verified</cite>、<cite class="paper">HLE-Verified</cite>
          与
          <cite class="paper">BrowseComp-Plus</cite>
          等成对演进工作。
        </li>
        <li>
          <strong>验证与使用统一，驱动造题过程优胜劣汰</strong>：验证 Judge 时，匿名插入标尺测 <code>Accept &gt; Reject</code> 分离度与多次重插稳定度；日常使用时，把第 <code>t</code> 轮造题流程产出的 Bench <code>V_t</code> 插进同一序列并按轮存档——如果 <code>V_t</code> 排在上一轮之上，说明这轮对造题过程的改进有效，继续沿用这一版流程往下进化；如果排在之下，就建议 Meta 弃用这轮改法、回到历史最优的流程版本重新分叉。
        </li>
      </ul>

      <!-- Figure 3 -->
      <figure>
        <div class="acl-canvas">
          <Fig3JudgeLoop />
        </div>
        <figcaption>
          <strong>Figure 3: Judge《评审总纲》与单轨偏序插入闭环。</strong>左侧通过 Auto Research 结合评审 Notes 生成冻结细则；中间按 50% 实跑检验与 50% Multi-Agent Review 独立计分；右侧将第 <code>t</code> 轮流程产出的 Bench 匿名插入 <code>Reject &lt; Accept</code> 单轨标尺，决定沿用本轮流程还是回退历史最优。
        </figcaption>
      </figure>

      <div class="table-scroll">
        <table>
          <thead>
            <tr>
              <th>评审大类</th>
              <th>核心维度与默认权重</th>
              <th>计分与槽位扩展规则</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>1. 实跑检验 · 50%</strong></td>
              <td><code>1.1 偏序关系</code> 60% · <code>1.2 难度与饱和度</code> 40%，均在剔除坏题后的干净题集上复核</td>
              <td>套件级直接计分，默认 <code>@3</code> 最高思考强度实跑；支持同时新增多项扩展槽位。</td>
            </tr>
            <tr>
              <td><strong>2. Multi-Agent Review · 50%</strong></td>
              <td><code>2.1 领域真实性</code> 25% · <code>2.2 防泄漏与隔离</code> 30% · <code>2.3 判分器与参考解</code> 45%</td>
              <td>并行分片结合解题轨迹评审；各维独立打 <code>1 / 0.5 / 0</code>，单题加权后统一求均值推全集，大数据集用等比例随机抽样。</td>
            </tr>
            <tr>
              <td><strong>可扩展槽位规则</strong></td>
              <td>全部维度与槽位均独立计分，单项失分不连带清零其他项</td>
              <td>顶层 <code>50/50</code> 锁死；加 1 个槽位占本大类 <code>20%</code>，核心缩至 80%；加 <code>k ≥ 2</code> 个平分 <code>30% ÷ k</code>，核心保底 70%。</td>
            </tr>
          </tbody>
        </table>
      </div>

      <!-- SECTION 2: WHAT WE HAVE DONE -->
      <h2 id="done">二、我们已经完成了哪些工作</h2>

      <p>到目前为止，我们没有铺太大的摊子，而是集中把最底层的四块砖先搭扎实了：</p>

      <ol class="flat-list">
        <li>
          <span class="flat-num">01</span>
          <div>
            <p class="flat-title">三层知识库基建与图谱检索工具合入</p>
            <p class="flat-desc">
              完成了原始论文层、双向隔离的深读 Notes 层以及顶层 Metadata 图谱检索工具的搭建并合入主干，覆盖 13 个领域、189 个现役 Benchmark 和 547 条多维打标造题管线，已沉淀 64 篇评测与审计深读笔记。
            </p>
          </div>
        </li>
        <li>
          <span class="flat-num">02</span>
          <div>
            <p class="flat-title"><code>@penguinharness/autobench</code> 插件初版架构</p>
            <p class="flat-desc">
              跑通 Super / Meta / Pipeline / Judge 四角色协作框架，用 Docker 与 Harbor 1.0 容器挂载实现物理隔离，清理掉所有容易误伤的硬编码拦截钩子与写死算分脚本，并补齐了基础单测与完整性校验。
            </p>
          </div>
        </li>
        <li>
          <span class="flat-num">03</span>
          <div>
            <p class="flat-title">Judge《评审总纲》与独立计分规则定型</p>
            <p class="flat-desc">
              将评判原则浓缩为极简纯文本总纲：两大类 50/50 锁死、各维独立计分不连带清零、单题到全集统一用均值、支持多槽位组合稀释，并接入 MMSP 三桶成本统计与最高思考强度规范。
            </p>
          </div>
        </li>
        <li>
          <span class="flat-num">04</span>
          <div>
            <p class="flat-title">跨领域好 / 坏 Benchmark 调研与偏序标尺初筛</p>
            <p class="flat-desc">
              交叉检索 <cite class="paper">Benchmarks' Last Exam</cite>、<cite class="paper">Epoch AI Benchmark Reviews</cite>、<cite class="paper">BetterBench</cite> 及内部 64 篇深读笔记，摸清了主流 Benchmark 的 4 类典型失效模式——已饱和、算分代码 Bug、容器作弊与隐藏规则误杀；确定初版采用单轨 <strong>Reject 全量集 vs. Accept 去脏洁净前沿集</strong>，同时找到用「改进旧 Bench 论文」批量收集偏序对的捷径。
            </p>
          </div>
        </li>
      </ol>

      <div class="callout">
        <p><strong>阶段小结：</strong>知识底座、插件骨架、评审原则和标尺初筛已经齐备，工作重心已转入实测验证与跑通闭环。</p>
      </div>

      <!-- SECTION 3: WHAT WE ARE CURRENTLY DOING -->
      <h2 id="active">三、我们眼下正在推进的工作</h2>

      <p>当前正并行推进两件具体实事，与首页任务板里的「进行中」一一对应：</p>

      <ol class="flat-list">
        <li>
          <span class="flat-num">01</span>
          <div>
            <p class="flat-title">准备 Judge 单轨偏序标尺验证实验</p>
            <p class="flat-desc">
              拉取并整理单轨初版的 <code>Reject</code> 全量集与 BLE 清洗后的 <code>Accept</code> 洁净子集，同时结合
              <cite class="paper">Platinum Benchmarks</cite>、<cite class="paper">EvalPlus</cite>、<cite class="paper">SciCode-Verified</cite>
              等成对演进论文与社区参考意见持续扩充标尺，准备匿名插入排序测试，验证 Judge 能否稳定拉开好坏分离度且多次重插不抖动。
            </p>
          </div>
        </li>
        <li>
          <span class="flat-num">02</span>
          <div>
            <p class="flat-title">端到端实跑插件 &amp; 借鉴 AutoResearch 优秀思路</p>
            <p class="flat-desc">
              完整实跑 <code>@penguinharness/autobench</code> 插件排查真实工程 Bug，同时调研并吸收经典 AutoResearch 项目的可借鉴思路，例如
              <a
                href="https://github.com/wanshuiyin/auto-claude-code-research-in-sleep"
                target="_blank"
                rel="noopener noreferrer"
              >
                ARIS / auto-claude-code-research-in-sleep
              </a>
              这类轻量纯 Markdown Skill、跨模型评审循环与自动化实验编排做法；等偏序实验跑出初步结论、团队对齐后再同步更新 Skill。
            </p>
          </div>
        </li>
      </ol>

      <div class="mt-12 flex items-center justify-between border-t border-gray-200 pt-5 text-sm dark:border-gray-800">
        <RouterLink to="/">← 返回任务板</RouterLink>
        <span class="mono text-xs text-gray-500 dark:text-gray-400">Update #01 · {{ post.date }}</span>
      </div>
    </article>
  </div>
</template>
