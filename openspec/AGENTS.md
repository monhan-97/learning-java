## 目录职责

`openspec/` 保存课程规格、课程索引和 OpenSpec 配置。

关键文件：

- `config.yaml` 定义课程规格的上下文和编写规则。
- `README.md` 提供全部课程的规格索引。
- `specs/<课程目录>/<课程名称>/spec.md` 保存每一节 45 分钟课程的独立规格。
- `specs/<课程目录>/<课程名称>/tasks.md` 保存同一节课的课堂执行任务。
- `changes/` 为未来课程结构调整保留变更目录，不与 116 份正式课程规格混在一起。
- 课程目录必须与根目录课程章节文件名一致，例如 `01-java-runtime-and-basics`。
- 每节课目录必须使用对应课程名称，不得使用 `lesson-01`、`lesson-001` 等课号名称。

## 规则

- 所有面向读者的标题和正文必须使用简体中文，固定结构关键词 `Purpose`、`Requirements`、`Requirement`、`Scenario`、`WHEN`、`THEN`、`MUST` 和 `SHOULD` 保持英文。
- 每节课必须独立对应一个课程名称 capability，不能把多节课程合并到一个规格。
- 每节课的规格和任务必须放在同一个课程名称目录下，便于按课程名称查找。
- 课程名称中的 Markdown 反引号必须移除，`/` 必须替换为全角 `／`，其余名称保持原样。
- 正式课程规格作为已接受学习契约保存；调整课程结构时再使用 `changes/` 记录变更意图、影响和任务。
- 每节课必须有一份配套 `tasks.md`，至少覆盖预测、解释、实践、故障、验证、复述和复盘。
- 主线课程为 1-72，加餐课程为 73-84，选学课程为 85-116。
- 每份课程规格至少描述核心问题、课堂实践、失败路径和迁移风险。
- 修改根目录课程章节后，运行 `node scripts/generate-lesson-specs.mjs` 同步 OpenSpec。
- 修改规格后，运行 `npx -y @fission-ai/openspec@2.4.2 validate --specs --all --strict` 校验。
- 不要把课程说明当成应用源码；课程正文、OpenSpec 和后续练习代码需要分别维护。

## 验证

- 每个课程名称目录必须有且只有一个 `spec.md`。
- 每个课程名称目录必须有且只有一个 `tasks.md`。
- 课程目录和课程名称目录的相对位置必须正确，`lesson-NNN` 目录不得残留。
- `spec.md` 与 `tasks.md` 必须互相链接，并保持课号、主题和章节一致。
- 不得再创建独立的 `openspec/tasks/` 目录存放课程任务。
- `tasks.md` 必须使用分组复选框和连续编号，并覆盖交付物、验收和复盘。
- 课号 1-116 必须全部存在，不能重复或缺失。
- 每份规格必须包含 `## Purpose`、`## Requirements`、至少一条 `### Requirement`，以及带 `WHEN` 和 `THEN` 的 `#### Scenario`。
