<script setup lang="ts">
import { computed, watchEffect } from "vue";
import { useRoute } from "vue-router";
import { findPostBySlug } from "../data/updates";
import Fig1Architecture from "../components/figures/Fig1Architecture.vue";
import AutoResearchPromptPost from "../components/posts/AutoResearchPromptPost.vue";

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

    <AutoResearchPromptPost v-else-if="post.slug === 'autoresearch-prompts'" :post="post" />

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
        </div>
      </header>

      <!-- SECTION 1: OVERALL APPROACH -->
      <h2 id="vision">一、我们目前的整体思路</h2>

      <p>
        今天做 Agent 评测卡在两个地方：一是手工造一套高难度、环境隔离严谨的 Benchmark 极慢，换一个新领域就得从头重新设计整套造题流程；二是哪怕是主流的明星 Benchmark，也普遍存在大量坏题、判分误杀和作弊漏洞。
      </p>

      <p>
        针对第一个问题，过去大多数自动造榜工作往往是针对某一个特定领域，人工 design 一套专门的生产流程，换到新赛道仍需要重新设计。AutoBench 的思路是<strong>用 Auto Research 的方式把流程 design 的过程自动化</strong>——依托<strong>面向 Agent 的知识库</strong>，先自动调研并生成适配当前领域的<strong>可进化造题 Spec</strong>，再交给<strong>并行流水线</strong>批量合成 Benchmark，并在后续轮次中不断进化造题流程本身。
      </p>

      <p>
        针对第二个问题，我们引入了一套独立隔离的<strong>偏序 Judge</strong>，通过实跑检验、Multi-Agent Review 与各领域由好到坏的偏序插入机制，系统排查坏题、判分误杀与环境作弊漏洞，并给出本轮 Benchmark 在该领域序列中的相对位置与诊断报告。这份反馈不仅用来验收题目质量，也直接检验这一轮流程改进有没有让 Benchmark 变好，从而驱动造题过程持续自我进化。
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

      <h3>1.1 面向 Agent 的知识库</h3>
      <p>
        要让 AI 能通过 Auto Research 设计出靠谱的造题与评审方案，第一步是给它搭一个检索高效的知识库。我们把已有资料按粒度逐层沉淀：底层保留<strong>原始论文</strong>，中层提炼出覆盖造题与评审实践的<strong>深读 Notes</strong>，顶层浓缩为面向 Agent 检索的 <strong>Metadata</strong>。Agent 查阅时自顶向下——先通过 Metadata 快速筛选相关领域、Pipeline 与 Judge 线索，再按需下钻阅读对应 Notes 或回溯原文。这套结构目前仍在持续演进，后续会围绕明确的 Agent Target 进一步补充中间表示。
      </p>

      <h3>1.2 让“造 Benchmark 的过程”本身可进化</h3>
      <p>不同类型 Benchmark 的造题门道完全不同，很难靠同一套固定流程覆盖所有赛道。举三个典型例子：</p>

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
        正因为每个领域的造题逻辑差异巨大，我们把造题流程沉淀为<strong>可进化造题 Spec</strong>，安全边界交给 Docker 和 Harbor 容器挂载保证，再由 <code>Pipeline Agent</code> 展开并调度多个造题子 Agent 并行完成题面设计、判分器构建、环境封装与校准自审。每一轮结束后，Meta Agent 结合 Judge 诊断与真实轨迹，再去查阅知识库，直接修订和升级造题 Spec——进化的不只是某几道题，而是 AI 造 Benchmark 的整套流程与方法。
      </p>

      <h3>1.3 Judge 思路</h3>
      <div class="my-5 rounded-lg border border-dashed border-gray-300 bg-gray-50/70 px-5 py-4 text-sm text-gray-500 dark:border-gray-700 dark:bg-gray-900/40 dark:text-gray-400">
        待补充：Judge 评审方案与实验验证正在迭代设计中，定稿后将在此更新。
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
