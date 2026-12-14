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
          手工造一套高质量 Agent Benchmark 太慢，而且每换一个领域，整套造题、搭环境和写测试的流程都得从头重设计。我们要做的不只是让 AI 造出一个靠谱的 Benchmark，更要让它「造 Benchmark 的过程本身」能基于真实反馈持续进化。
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
        今天做 Agent 评测卡在两个地方：一是手工造一套高难度、环境隔离严谨的 Benchmark 极慢，换一个新领域就得从头重新设计整套造题流程；二是 2026 年的多项公开审计已经实锤，哪怕是被旗舰模型发布会高频引用的明星 Benchmark，也普遍藏着大量坏题、判分误杀或作弊漏洞——例如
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
        ——把整件事拆成<strong>三块彼此解耦的能力</strong>：<strong>面向 Agent 的知识库外脑</strong>、<strong>可进化的造题 Spec 与并行流水线</strong>、<strong>独立的偏序 Judge 负责验收并检验流程有没有变强</strong>。
      </p>

      <!-- Figure 1 -->
      <figure>
        <div class="acl-canvas">
          <Fig1Architecture />
        </div>
        <figcaption>
          <strong>Figure 1: AutoBench 整体架构与造题流程进化闭环。</strong>Super Agent 做顶层编排；Meta Agent 借助知识库设计并持续演进可进化造题 Spec；Pipeline Agent 按 Spec 展开并扇出多个造题子 Agent 并行合成新 Benchmark；全新隔离的独立偏序 Judge 结合知识库在对应领域的偏序列表中完成定位与诊断，驱动下一轮流程进化。
        </figcaption>
      </figure>

      <h3>1.1 面向 Agent 的知识库：从原始论文到深读 Notes 再到 Metadata 图谱</h3>
      <p>
        要让 AI 自动造好 Benchmark、还能把关质量，第一步是给它搭一个检索高效且职责清晰的“外脑”。我们目前的知识库自底向上逐层压缩：底层沉淀<strong>原始论文与开源资产</strong>；中层提炼出<strong>深读 Notes 与实战经验</strong>，并按职责拆成<strong>造题 Notes</strong> 与<strong>评审 Notes</strong> 互不干扰；顶层进一步浓缩为机器可读的 <strong>Metadata 与检索索引</strong>。Agent 查阅时正好自顶向下——先通过顶层 Metadata 快速定位方向和管线，再按需下钻阅读对应视角的深读 Notes，必要时回溯底层原始论文。后续我们也会持续优化知识库结构与中间表示，每次优化先明确服务的 Agent Target 再动手迭代。
      </p>

      <!-- Figure 2 -->
      <figure>
        <div class="acl-canvas">
          <Fig2KnowledgePyramid />
        </div>
        <figcaption>
          <strong>Figure 2: 当前知识库分层结构。</strong>自底向上逐层浓缩：底层收录原始论文、代码与数据集；中层沉淀深读 Notes，将造题视角与评审视角分开存放、互不干扰；顶层提炼为机器可读的 Metadata 与检索索引，供 Agent 自顶向下快速定位并按需下钻。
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
        正因为每个领域的造题逻辑差异巨大，插件里刻意不写死僵硬的流程脚本：安全边界交给 Docker 和 Harbor 容器挂载保证；整个造题方法沉淀为<strong>可进化造题 Spec</strong>，由 <code>Pipeline Agent</code> 展开并调度多个造题子 Agent 并行完成题面设计、判分器构建、环境封装与校准自审。每一轮结束后，Meta Agent 结合 Judge 诊断与真实轨迹，再去查阅知识库，直接修订和升级造题 Spec——进化的不只是某几道题，而是 AI 造 Benchmark 的整套流程与方法。
      </p>

      <h3>1.3 Judge 思路：评审总纲打底 + 各领域由好到坏偏序插入闭环</h3>
      <p>
        光给一个新 Bench 打出 <code>0.81</code> 这样的绝对分，既不好判断它在当前领域里到底算什么档位，也很难检验 Judge 自己稳不稳定。参考
        <cite class="paper">Benchmarks' Last Exam</cite>、<cite class="paper">Epoch AI Benchmark Reviews</cite>
        与
        <cite class="paper">BetterBench</cite>
        的审计思路，我们正在围绕<strong>「评审总纲 + 各领域偏序插入闭环」</strong>推进 Judge 规则设计与实验验证：
      </p>

      <ul>
        <li>
          <strong>纯文本评审总纲</strong>：固定 <strong>50% 实跑检验 + 50% Multi-Agent Review</strong>。所有维度独立计分，单项失分只扣本项权重，不连带清零其他项；针对不同领域，支持通过 Auto Research 结合知识库同时挂载多个可扩展槽位，加 1 个占 20%，多个平分 30% 上限。
        </li>
        <li>
          <strong>按领域构建由好到坏的 Benchmark 偏序列表</strong>：不同领域对高质量 Benchmark 的侧重差异很大，我们正在为各个领域分别整理一份由好到坏排序的公开 Benchmark 列表——这份偏序列表不只用于检验 Judge，更是 Judge 实际运作的核心依赖。
        </li>
        <li>
          <strong>验证与使用统一，驱动造题流程优胜劣汰</strong>：验证阶段利用各领域的偏序列表测试 Judge 的区分能力与多次重测稳定性；实际评审时，把第 <code>t</code> 轮造题流程产出的 Bench <code>V_t</code> 匿名插入对应领域的偏序列表并按轮存档——如果 <code>V_t</code> 排在上一轮之上，说明这轮对造题流程的改进有效，继续沿用；如果排在之下，就建议 Meta 弃用这轮改法、回退到历史最优版本重新分叉。
        </li>
      </ul>

      <!-- Figure 3 -->
      <figure>
        <div class="acl-canvas">
          <Fig3JudgeLoop />
        </div>
        <figcaption>
          <strong>Figure 3: Judge《评审总纲》与各领域偏序插入闭环。</strong>左侧通过 Auto Research 结合知识库生成整代冻结的评审细则；中间按 50% 实跑检验与 50% Multi-Agent Review 独立计分；右侧将第 <code>t</code> 轮流程产出的 Bench 匿名插入对应领域由好到坏的偏序列表，决定沿用本轮流程还是回退历史最优。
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
              <td>并行分片结合解题轨迹评审；各维独立打 <code>1 / 0.5 / 0</code>，单题加权后统一求均值推全集，大数据集采用抽样。</td>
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

      <p>目前已经扎实落地了两项阶段性成果，与首页任务板的「已完成」一一对应：</p>

      <ol class="flat-list">
        <li>
          <span class="flat-num">01</span>
          <div>
            <p class="flat-title">知识库分类图谱与 Pipeline / Judge 打标</p>
            <p class="flat-desc">
              围绕知识库里积累的 Benchmark 与论文建立了统一的分类图谱与检索工具 <code>abk</code>，把 13 个领域下的 189 个现役 Benchmark 归入清晰分类，并完成了 547 条造题 Pipeline 多维打标及 Judge 评测相关标注，解决过去 Agent 寻找造题 Pipeline 和 Judge 设计时需要逐篇翻查论文的问题。
            </p>
          </div>
        </li>
        <li>
          <span class="flat-num">02</span>
          <div>
            <p class="flat-title">AutoBench 插件初版落地与首轮造题跑通</p>
            <p class="flat-desc">
              完成了初版 AutoBench Plugin 的实现与发布，建立起不写死僵硬脚本的纯文本造题与评审框架，并通过该插件端到端跑通完整生产流程，基于 Harness Trace 成功生产出初版 <code>Harness-Dev-Bench</code>。
            </p>
          </div>
        </li>
      </ol>

      <!-- SECTION 3: WHAT WE ARE CURRENTLY DOING -->
      <h2 id="active">三、我们眼下正在推进的工作</h2>

      <p>当前正并行推进四项核心工作，与首页任务板里的「进行中」完全同步：</p>

      <ol class="flat-list">
        <li>
          <span class="flat-num">01</span>
          <div>
            <p class="flat-title">优化 AutoBench 插件可用性并融合前沿 AutoResearch 方法</p>
            <p class="flat-desc">
              在真实造题场景中使用 PenguinHarness 端到端运行插件，排查并修复现有故障；同时拆解近期开源的 AutoResearch 工作——例如
              <a
                href="https://mp.weixin.qq.com/s/BUJOO5hqKqL1-5WxG3XBrw?from=groupmessage&isappinstalled=0&scene=1&clicktime=1796989267&enterid=1796989267"
                target="_blank"
                rel="noopener noreferrer"
              >
                RedRSI-Serve
              </a>
              与
              <a
                href="https://github.com/wanshuiyin/auto-claude-code-research-in-sleep"
                target="_blank"
                rel="noopener noreferrer"
              >
                ARIS
              </a>
              ——提炼有效编排策略融入 AutoBench 的造题与迭代流程，并做改版前后的端到端对照验证。
            </p>
          </div>
        </li>
        <li>
          <span class="flat-num">02</span>
          <div>
            <p class="flat-title">设计 AutoBench Judge 评审规则并通过实验验证判定稳定性</p>
            <p class="flat-desc">
              以纯文本规则为主体收敛 Judge 评审框架，明确单题与整榜评判、抽样方式、模型实跑检验及跨轮偏序比较规则，并在各领域多榜上实测验证 Judge 的区分力与重复测试稳定性。
            </p>
          </div>
        </li>
        <li>
          <span class="flat-num">03</span>
          <div>
            <p class="flat-title">构建各领域由好到坏的 Benchmark 列表</p>
            <p class="flat-desc">
              与 Judge 规则设计并行推进，为各个领域分别整理一份有据可依、由好到坏排序的公开 Benchmark 偏序列表，既用于验证 Judge 的稳定性，也在实际评审时直接作为各领域的偏序序列使用。
            </p>
          </div>
        </li>
        <li>
          <span class="flat-num">04</span>
          <div>
            <p class="flat-title">优化知识库结构</p>
            <p class="flat-desc">
              在现有「原始论文 → 深读 Notes → Metadata 图谱」基础上继续优化结构并添加面向 Agent 的中间表示；每项优化均先明确服务的 Agent Target 与衡量方式，再对比优化前后的检索准确率与上下文开销。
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
