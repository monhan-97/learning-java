import { mkdirSync, readFileSync, readdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const rootDir = process.cwd();
const openspecDir = join(rootDir, "openspec");
const specsDir = join(openspecDir, "specs");
const chapterFilePattern = /^\d{2}-.+\.md$/;

function parseTableRow(line) {
  return line
    .trim()
    .slice(1, -1)
    .split("|")
    .map((cell) => cell.trim());
}

function getColumnIndex(headers, patterns) {
  return headers.findIndex((header) =>
    patterns.some((pattern) => header.includes(pattern)),
  );
}

function lessonType(number) {
  if (number <= 72) {
    return "主线课";
  }
  if (number <= 84) {
    return "加餐课";
  }
  return "选学课";
}

function toLessonDirectory(topic) {
  return topic.replace(/`/g, "").replace(/\//g, "／").trim();
}

function defaultPrerequisite(number, type) {
  if (number === 1) {
    return "无，按课程总览直接开始。";
  }
  if (type === "主线课") {
    return `完成课号 ${number - 1}，或经导师确认具备同等基础。`;
  }
  return "完成所属章节主线课，并具备本课表格中列出的前置条件。";
}

function collectLessons() {
  const lessons = new Map();
  const chapterFiles = readdirSync(rootDir)
    .filter((file) => chapterFilePattern.test(file))
    .sort();

  for (const file of chapterFiles) {
    const content = readFileSync(join(rootDir, file), "utf8");
    const chapterMatch = content.match(/^# 第 (\d+) 章：(.+)$/m);
    const chapterNumber = chapterMatch?.[1] ?? "";
    const chapterTitle = chapterMatch?.[2] ?? file;
    const lines = content.split(/\r?\n/);
    let currentSection = "";

    for (let index = 0; index < lines.length; index += 1) {
      const line = lines[index];

      if (line.startsWith("## ")) {
        currentSection = line.slice(3).trim();
      }

      const separator = lines[index + 1] ?? "";
      if (!line.startsWith("|") || !separator.startsWith("|---")) {
        continue;
      }

      const headers = parseTableRow(line);
      const lessonIndex = getColumnIndex(headers, ["课号"]);
      if (lessonIndex === -1) {
        continue;
      }

      const topicIndex = getColumnIndex(headers, ["主题"]);
      const questionIndex = getColumnIndex(headers, ["问题"]);
      const analogyIndex = getColumnIndex(headers, ["比喻"]);
      const practiceIndex = getColumnIndex(headers, ["练习", "实践任务"]);
      const prerequisiteIndex = getColumnIndex(headers, ["前置条件"]);
      const reviewIndex = getColumnIndex(headers, ["什么时候看"]);

      let rowIndex = index + 2;
      while ((lines[rowIndex] ?? "").trim().startsWith("|")) {
        const cells = parseTableRow(lines[rowIndex]);
        const lessonCell = cells[lessonIndex] ?? "";

        if (/^\d+$/.test(lessonCell)) {
          const number = Number(lessonCell);
          const type = lessonType(number);
          const topic = cells[topicIndex] || `第 ${number} 课`;
          const prerequisite =
            cells[prerequisiteIndex] ||
            defaultPrerequisite(number, type);

          if (lessons.has(number)) {
            throw new Error(`课号 ${number} 在多个章节中重复出现。`);
          }

          lessons.set(number, {
            number,
            type,
            courseDir: file.replace(/\.md$/, ""),
            chapterNumber,
            chapterTitle,
            sourceFile: file,
            section: currentSection || "课程表",
            topic,
            lessonDir: toLessonDirectory(topic),
            question:
              cells[questionIndex] ||
              `如何理解并正确使用“${topic}”？`,
            analogy: cells[analogyIndex] || "用现实生活流程解释本课概念",
            practice:
              cells[practiceIndex] || "完成最小代码实验并记录运行结果",
            prerequisite,
            reviewTiming:
              cells[reviewIndex] ||
              (type === "主线课"
                ? "按课程顺序当堂学习。"
                : "完成本章主线和前置任务后，遇到真实问题时回看。"),
          });
        }

        rowIndex += 1;
      }

      index = rowIndex - 1;
    }
  }

  return lessons;
}

function lessonTarget(lesson) {
  return `${lesson.courseDir}/${lesson.lessonDir}`;
}

function renderSpec(lesson, lessons) {
  const previousLesson =
    lesson.number > 1 ? lessons.get(lesson.number - 1) : null;
  const nextLesson =
    lesson.number < 116 ? lessons.get(lesson.number + 1) : null;
  const previousLink = previousLesson
    ? `[上一课](<../../${lessonTarget(previousLesson)}/spec.md>)`
    : "无";
  const nextLink = nextLesson
    ? `[下一课](<../../${lessonTarget(nextLesson)}/spec.md>)`
    : "无";

  return `# 第 ${lesson.number} 课：${lesson.topic}

## Purpose

本规格定义第 ${lesson.number} 节 45 分钟课程《${lesson.topic}》的学习目标、课堂问答、实践任务和验收行为。课程面向有前端经验的学习者，用生活化比喻建立直觉，再通过代码、故障和复述验证理解。

## 课程信息

- 课号：${lesson.number}
- 课程类型：${lesson.type}
- 课程目录：\`${lessonTarget(lesson)}\`
- 所属章节：第 ${lesson.chapterNumber} 章《${lesson.chapterTitle}》
- 来源章节：[${lesson.sourceFile}](../../../../${lesson.sourceFile})
- 配套任务：[tasks.md](tasks.md)
- 课程小节：${lesson.section}
- 时长：45 分钟
- 前置要求：${lesson.prerequisite}
- 回看时机：${lesson.reviewTiming}

## Requirements

### Requirement: 能回答本课核心问题

学生 MUST 围绕“${lesson.question}”给出自己的判断，并说明“${lesson.analogy}”这个比喻能解释什么，以及在哪些地方会失真。

#### Scenario: 主动解释问题

- **WHEN** 导师提出“${lesson.question}”
- **THEN** 学生能用自己的话给出回答，并指出至少一个成立条件

#### Scenario: 说明比喻边界

- **WHEN** 导师追问“${lesson.analogy}”与真实 Java 后端的差异
- **THEN** 学生能指出至少一个类比无法覆盖的技术边界

### Requirement: 完成课堂实践并验证结果

学生 MUST 完成“${lesson.practice}”，保留可检查的代码、测试、命令输出、流程图或问题记录。

#### Scenario: 完成最小实践

- **WHEN** 学生按 45 分钟课堂流程完成“${lesson.practice}”
- **THEN** 当堂产出可运行或可检查的学习结果

#### Scenario: 观察失败路径

- **WHEN** 导师要求改变输入、增加异常条件或制造故障
- **THEN** 学生能记录现象、定位原因并说明修复方式

### Requirement: 能迁移到真实项目并说明代价

学生 MUST 把本课结论联系到真实项目，说明不用它会出现的风险，以及引入它带来的复杂度或成本。

#### Scenario: 回答迁移问题

- **WHEN** 导师给出真实项目场景，要求学生判断是否需要使用本课方法或工具
- **THEN** 学生能给出选择、理由、失败后果和验证方式

## 45 分钟课堂流程

| 时间 | 内容 |
|---|---|
| 3 分钟 | 检查上一课作业和问题 |
| 7 分钟 | 提出“${lesson.question}”，学生先预测 |
| 10 分钟 | 用“${lesson.analogy}”画图解释原理和边界 |
| 15 分钟 | 完成“${lesson.practice}” |
| 5 分钟 | 改变输入或制造失败，学生定位问题 |
| 5 分钟 | 学生复述结论并记录课后问题 |

## 验收清单

- [ ] 能脱离课件回答本课核心问题。
- [ ] 能说明现实比喻与真实实现之间的差异。
- [ ] 已完成“${lesson.practice}”并保留可检查结果。
- [ ] 能说出一个失败场景、排查入口和修复方式。
- [ ] 能用一句话说明本课在真实项目中的适用边界。

## 关联课程

- ${previousLink}
- ${nextLink}
- [返回 OpenSpec 课程索引](../../../README.md)
`;
}

function renderTasks(lesson) {
  const capability = lessonTarget(lesson);

  return `# 第 ${lesson.number} 课任务：${lesson.topic}

## 任务信息

- 关联规格：[spec.md](spec.md)
- 课程类型：${lesson.type}
- 课程目录：\`${capability}\`
- 所属章节：第 ${lesson.chapterNumber} 章《${lesson.chapterTitle}》
- 来源章节：[${lesson.sourceFile}](../../../../${lesson.sourceFile})
- 时长：45 分钟
- 前置要求：${lesson.prerequisite}
- 回看时机：${lesson.reviewTiming}

## 任务目标

完成本节后，学生必须能够回答核心问题、解释现实比喻的边界、完成实践任务，并说明本课方法在真实项目中的使用代价。

## 1. 课前与概念任务

- [ ] 1.1 课前预测：写下对“${lesson.question}”的第一判断，并标记仍然不确定的地方。
- [ ] 1.2 概念解释：用“${lesson.analogy}”向导师解释本课主题，不照读定义。
- [ ] 1.3 比喻纠偏：补充一句“这个比喻在真实 Java 后端中哪里不准确”。

## 2. 实践与故障任务

- [ ] 2.1 完成实践：${lesson.practice}。
- [ ] 2.2 制造失败：改变一个输入、增加异常条件或制造故障，并记录实际现象。
- [ ] 2.3 定位修复：写出失败原因、排查入口、证据和修复方式。

## 3. 迁移与复述任务

- [ ] 3.1 迁移判断：给出一个真实项目场景，说明是否需要本课方法、风险和验证方式。
- [ ] 3.2 口头复述：不用课件，用三句话总结本课核心结论和适用边界。

## 4. 当堂交付物

- [ ] 4.1 保留可运行代码、测试、命令输出、流程图或书面记录。
- [ ] 4.2 保留一条失败场景记录，包含现象、原因和修复。
- [ ] 4.3 写出一句关于适用场景或引入代价的判断。
- [ ] 4.4 记录至少一个仍未理解、需要课后继续验证的问题。

## 5. 验收任务

- [ ] 5.1 能回答“${lesson.question}”。
- [ ] 5.2 能指出“${lesson.analogy}”无法覆盖的技术边界。
- [ ] 5.3 已保留“${lesson.practice}”的可检查结果。
- [ ] 5.4 能说明一个失败路径和排查入口。
- [ ] 5.5 能说明本课方法在真实项目中的使用边界。

## 6. 课后复盘

- [ ] 6.1 把本节结果整理到练习仓库或学习记录。
- [ ] 6.2 对照 [课程规格](spec.md) 检查验收项。
- [ ] 6.3 写下一个需要继续追问的问题，并在遇到真实项目场景时回看本课。
`;
}

function renderIndex(lessons) {
  const rows = [...lessons.values()]
    .sort((left, right) => left.number - right.number)
    .map(
      (lesson) =>
        `| ${lesson.number} | ${lesson.type} | \`${lesson.courseDir}\` | ${lesson.chapterNumber} | ${lesson.topic} | [spec.md](<specs/${lessonTarget(lesson)}/spec.md>) | [tasks.md](<specs/${lessonTarget(lesson)}/tasks.md>) |`,
    )
    .join("\n");

  return `# OpenSpec 课程索引

本目录把课程中的每一节 45 分钟课程定义为一个独立 OpenSpec capability。主线课、加餐课和选学课均保留全局课号，便于与根目录章节对照。

## 使用方式

- 每节课的 \`spec.md\` 与 \`tasks.md\` 放在同一个课程目录。
- 学习前先看目标课的 \`spec.md\`，明确问题、实践和验收。
- 学习时打开同目录的 \`tasks.md\`，按课堂任务逐项完成并勾选。
- 学习后逐项填写验收清单，并把失败场景写入自己的练习记录。
- 根目录课程章节发生变化时，运行 \`node scripts/generate-lesson-specs.mjs\`。
- 校验全部规格时，运行 \`npx -y @fission-ai/openspec@2.4.2 validate --specs --all --strict\`。

## 课程规格与任务

| 课号 | 类型 | 课程目录 | 章节 | 主题 | 规格 | 任务 |
|---|---|---|---|---|---|---|
${rows}
`;
}

const lessons = collectLessons();
const missing = [];

for (let number = 1; number <= 116; number += 1) {
  if (!lessons.has(number)) {
    missing.push(number);
  }
}

if (missing.length > 0) {
  throw new Error(`缺少课号：${missing.join(", ")}`);
}

mkdirSync(specsDir, { recursive: true });

for (const lesson of lessons.values()) {
  const capabilityDir = join(
    specsDir,
    lesson.courseDir,
    lesson.lessonDir,
  );
  mkdirSync(capabilityDir, { recursive: true });
  writeFileSync(
    join(capabilityDir, "spec.md"),
    renderSpec(lesson, lessons),
    "utf8",
  );
  writeFileSync(
    join(capabilityDir, "tasks.md"),
    renderTasks(lesson),
    "utf8",
  );
}

writeFileSync(join(openspecDir, "README.md"), renderIndex(lessons), "utf8");
console.log(`已生成 ${lessons.size} 份课程 OpenSpec 和配套 task 清单。`);
