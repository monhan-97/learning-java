# OpenSpec 课程索引

本目录把课程中的每一节 45 分钟课程定义为一个独立 OpenSpec capability。主线课、加餐课和选学课均保留全局课号，便于与根目录章节对照。

## 使用方式

- 每节课的 `spec.md` 与 `tasks.md` 放在同一个课程目录。
- 学习前先看目标课的 `spec.md`，明确问题、实践和验收。
- 学习时打开同目录的 `tasks.md`，按课堂任务逐项完成并勾选。
- 学习后逐项填写验收清单，并把失败场景写入自己的练习记录。
- 根目录课程章节发生变化时，运行 `node scripts/generate-lesson-specs.mjs`。
- 校验全部规格时，运行 `npx -y @fission-ai/openspec@2.4.2 validate --specs --all --strict`。

## 课程规格与任务

| 课号 | 类型 | 课程目录 | 章节 | 主题 | 规格 | 任务 |
|---|---|---|---|---|---|---|
| 1 | 主线课 | `01-java-runtime-and-basics` | 1 | JDK、JVM 与编译运行 | [spec.md](<specs/01-java-runtime-and-basics/JDK、JVM 与编译运行/spec.md>) | [tasks.md](<specs/01-java-runtime-and-basics/JDK、JVM 与编译运行/tasks.md>) |
| 2 | 主线课 | `01-java-runtime-and-basics` | 1 | Maven 与依赖管理 | [spec.md](<specs/01-java-runtime-and-basics/Maven 与依赖管理/spec.md>) | [tasks.md](<specs/01-java-runtime-and-basics/Maven 与依赖管理/tasks.md>) |
| 3 | 主线课 | `01-java-runtime-and-basics` | 1 | 程序结构与断点调试 | [spec.md](<specs/01-java-runtime-and-basics/程序结构与断点调试/spec.md>) | [tasks.md](<specs/01-java-runtime-and-basics/程序结构与断点调试/tasks.md>) |
| 4 | 主线课 | `01-java-runtime-and-basics` | 1 | 类型、变量与 `null` | [spec.md](<specs/01-java-runtime-and-basics/类型、变量与 null/spec.md>) | [tasks.md](<specs/01-java-runtime-and-basics/类型、变量与 null/tasks.md>) |
| 5 | 主线课 | `01-java-runtime-and-basics` | 1 | 条件、循环与方法 | [spec.md](<specs/01-java-runtime-and-basics/条件、循环与方法/spec.md>) | [tasks.md](<specs/01-java-runtime-and-basics/条件、循环与方法/tasks.md>) |
| 6 | 主线课 | `01-java-runtime-and-basics` | 1 | 命令行计算器实验 | [spec.md](<specs/01-java-runtime-and-basics/命令行计算器实验/spec.md>) | [tasks.md](<specs/01-java-runtime-and-basics/命令行计算器实验/tasks.md>) |
| 7 | 主线课 | `01-java-runtime-and-basics` | 1 | 数组、`List`、`Map`、`Set` | [spec.md](<specs/01-java-runtime-and-basics/数组、List、Map、Set/spec.md>) | [tasks.md](<specs/01-java-runtime-and-basics/数组、List、Map、Set/tasks.md>) |
| 8 | 主线课 | `01-java-runtime-and-basics` | 1 | 对象引用与可变性 | [spec.md](<specs/01-java-runtime-and-basics/对象引用与可变性/spec.md>) | [tasks.md](<specs/01-java-runtime-and-basics/对象引用与可变性/tasks.md>) |
| 9 | 主线课 | `01-java-runtime-and-basics` | 1 | 内存版待办工具 | [spec.md](<specs/01-java-runtime-and-basics/内存版待办工具/spec.md>) | [tasks.md](<specs/01-java-runtime-and-basics/内存版待办工具/tasks.md>) |
| 10 | 主线课 | `02-oop-testing-engineering` | 2 | 类、对象与封装 | [spec.md](<specs/02-oop-testing-engineering/类、对象与封装/spec.md>) | [tasks.md](<specs/02-oop-testing-engineering/类、对象与封装/tasks.md>) |
| 11 | 主线课 | `02-oop-testing-engineering` | 2 | 继承、多态与接口 | [spec.md](<specs/02-oop-testing-engineering/继承、多态与接口/spec.md>) | [tasks.md](<specs/02-oop-testing-engineering/继承、多态与接口/tasks.md>) |
| 12 | 主线课 | `02-oop-testing-engineering` | 2 | 商品与订单模型评审 | [spec.md](<specs/02-oop-testing-engineering/商品与订单模型评审/spec.md>) | [tasks.md](<specs/02-oop-testing-engineering/商品与订单模型评审/tasks.md>) |
| 13 | 主线课 | `02-oop-testing-engineering` | 2 | 异常处理 | [spec.md](<specs/02-oop-testing-engineering/异常处理/spec.md>) | [tasks.md](<specs/02-oop-testing-engineering/异常处理/tasks.md>) |
| 14 | 主线课 | `02-oop-testing-engineering` | 2 | 泛型、枚举、注解 | [spec.md](<specs/02-oop-testing-engineering/泛型、枚举、注解/spec.md>) | [tasks.md](<specs/02-oop-testing-engineering/泛型、枚举、注解/tasks.md>) |
| 15 | 主线课 | `02-oop-testing-engineering` | 2 | 库存程序错误处理 | [spec.md](<specs/02-oop-testing-engineering/库存程序错误处理/spec.md>) | [tasks.md](<specs/02-oop-testing-engineering/库存程序错误处理/tasks.md>) |
| 16 | 主线课 | `02-oop-testing-engineering` | 2 | JUnit 5 单元测试 | [spec.md](<specs/02-oop-testing-engineering/JUnit 5 单元测试/spec.md>) | [tasks.md](<specs/02-oop-testing-engineering/JUnit 5 单元测试/tasks.md>) |
| 17 | 主线课 | `02-oop-testing-engineering` | 2 | Git、日志与代码评审 | [spec.md](<specs/02-oop-testing-engineering/Git、日志与代码评审/spec.md>) | [tasks.md](<specs/02-oop-testing-engineering/Git、日志与代码评审/tasks.md>) |
| 18 | 主线课 | `02-oop-testing-engineering` | 2 | 第一阶段项目答辩 | [spec.md](<specs/02-oop-testing-engineering/第一阶段项目答辩/spec.md>) | [tasks.md](<specs/02-oop-testing-engineering/第一阶段项目答辩/tasks.md>) |
| 19 | 主线课 | `03-sql-and-database` | 3 | JSON 与关系表 | [spec.md](<specs/03-sql-and-database/JSON 与关系表/spec.md>) | [tasks.md](<specs/03-sql-and-database/JSON 与关系表/tasks.md>) |
| 20 | 主线课 | `03-sql-and-database` | 3 | 建表与约束 | [spec.md](<specs/03-sql-and-database/建表与约束/spec.md>) | [tasks.md](<specs/03-sql-and-database/建表与约束/tasks.md>) |
| 21 | 主线课 | `03-sql-and-database` | 3 | 增删改查 SQL | [spec.md](<specs/03-sql-and-database/增删改查 SQL/spec.md>) | [tasks.md](<specs/03-sql-and-database/增删改查 SQL/tasks.md>) |
| 22 | 主线课 | `03-sql-and-database` | 3 | JOIN 查询 | [spec.md](<specs/03-sql-and-database/JOIN 查询/spec.md>) | [tasks.md](<specs/03-sql-and-database/JOIN 查询/tasks.md>) |
| 23 | 主线课 | `03-sql-and-database` | 3 | 分组、聚合与分页 | [spec.md](<specs/03-sql-and-database/分组、聚合与分页/spec.md>) | [tasks.md](<specs/03-sql-and-database/分组、聚合与分页/tasks.md>) |
| 24 | 主线课 | `03-sql-and-database` | 3 | 索引初步 | [spec.md](<specs/03-sql-and-database/索引初步/spec.md>) | [tasks.md](<specs/03-sql-and-database/索引初步/tasks.md>) |
| 25 | 主线课 | `04-spring-rest-and-data-access` | 4 | JDBC 与连接池 | [spec.md](<specs/04-spring-rest-and-data-access/JDBC 与连接池/spec.md>) | [tasks.md](<specs/04-spring-rest-and-data-access/JDBC 与连接池/tasks.md>) |
| 26 | 主线课 | `04-spring-rest-and-data-access` | 4 | MyBatis 第一条查询 | [spec.md](<specs/04-spring-rest-and-data-access/MyBatis 第一条查询/spec.md>) | [tasks.md](<specs/04-spring-rest-and-data-access/MyBatis 第一条查询/tasks.md>) |
| 27 | 主线课 | `04-spring-rest-and-data-access` | 4 | Repository 分层与测试 | [spec.md](<specs/04-spring-rest-and-data-access/Repository 分层与测试/spec.md>) | [tasks.md](<specs/04-spring-rest-and-data-access/Repository 分层与测试/tasks.md>) |
| 28 | 主线课 | `04-spring-rest-and-data-access` | 4 | Spring Boot 项目结构 | [spec.md](<specs/04-spring-rest-and-data-access/Spring Boot 项目结构/spec.md>) | [tasks.md](<specs/04-spring-rest-and-data-access/Spring Boot 项目结构/tasks.md>) |
| 29 | 主线课 | `04-spring-rest-and-data-access` | 4 | MVC 与请求处理 | [spec.md](<specs/04-spring-rest-and-data-access/MVC 与请求处理/spec.md>) | [tasks.md](<specs/04-spring-rest-and-data-access/MVC 与请求处理/tasks.md>) |
| 30 | 主线课 | `04-spring-rest-and-data-access` | 4 | 第一个 REST API | [spec.md](<specs/04-spring-rest-and-data-access/第一个 REST API/spec.md>) | [tasks.md](<specs/04-spring-rest-and-data-access/第一个 REST API/tasks.md>) |
| 31 | 主线课 | `04-spring-rest-and-data-access` | 4 | DTO 与参数校验 | [spec.md](<specs/04-spring-rest-and-data-access/DTO 与参数校验/spec.md>) | [tasks.md](<specs/04-spring-rest-and-data-access/DTO 与参数校验/tasks.md>) |
| 32 | 主线课 | `04-spring-rest-and-data-access` | 4 | 统一异常与错误码 | [spec.md](<specs/04-spring-rest-and-data-access/统一异常与错误码/spec.md>) | [tasks.md](<specs/04-spring-rest-and-data-access/统一异常与错误码/tasks.md>) |
| 33 | 主线课 | `04-spring-rest-and-data-access` | 4 | 日志与 OpenAPI | [spec.md](<specs/04-spring-rest-and-data-access/日志与 OpenAPI/spec.md>) | [tasks.md](<specs/04-spring-rest-and-data-access/日志与 OpenAPI/tasks.md>) |
| 34 | 主线课 | `05-transaction-concurrency-jvm` | 5 | 数据库事务 | [spec.md](<specs/05-transaction-concurrency-jvm/数据库事务/spec.md>) | [tasks.md](<specs/05-transaction-concurrency-jvm/数据库事务/tasks.md>) |
| 35 | 主线课 | `05-transaction-concurrency-jvm` | 5 | 并发扣库存 | [spec.md](<specs/05-transaction-concurrency-jvm/并发扣库存/spec.md>) | [tasks.md](<specs/05-transaction-concurrency-jvm/并发扣库存/tasks.md>) |
| 36 | 主线课 | `05-transaction-concurrency-jvm` | 5 | 幂等设计 | [spec.md](<specs/05-transaction-concurrency-jvm/幂等设计/spec.md>) | [tasks.md](<specs/05-transaction-concurrency-jvm/幂等设计/tasks.md>) |
| 37 | 主线课 | `05-transaction-concurrency-jvm` | 5 | 事件循环与 Java 多线程 | [spec.md](<specs/05-transaction-concurrency-jvm/事件循环与 Java 多线程/spec.md>) | [tasks.md](<specs/05-transaction-concurrency-jvm/事件循环与 Java 多线程/tasks.md>) |
| 38 | 主线课 | `05-transaction-concurrency-jvm` | 5 | 线程与线程池 | [spec.md](<specs/05-transaction-concurrency-jvm/线程与线程池/spec.md>) | [tasks.md](<specs/05-transaction-concurrency-jvm/线程与线程池/tasks.md>) |
| 39 | 主线课 | `05-transaction-concurrency-jvm` | 5 | `CompletableFuture` | [spec.md](<specs/05-transaction-concurrency-jvm/CompletableFuture/spec.md>) | [tasks.md](<specs/05-transaction-concurrency-jvm/CompletableFuture/tasks.md>) |
| 40 | 主线课 | `05-transaction-concurrency-jvm` | 5 | JVM 内存结构 | [spec.md](<specs/05-transaction-concurrency-jvm/JVM 内存结构/spec.md>) | [tasks.md](<specs/05-transaction-concurrency-jvm/JVM 内存结构/tasks.md>) |
| 41 | 主线课 | `05-transaction-concurrency-jvm` | 5 | GC 与 OOM | [spec.md](<specs/05-transaction-concurrency-jvm/GC 与 OOM/spec.md>) | [tasks.md](<specs/05-transaction-concurrency-jvm/GC 与 OOM/tasks.md>) |
| 42 | 主线课 | `05-transaction-concurrency-jvm` | 5 | 线程栈与线上排查 | [spec.md](<specs/05-transaction-concurrency-jvm/线程栈与线上排查/spec.md>) | [tasks.md](<specs/05-transaction-concurrency-jvm/线程栈与线上排查/tasks.md>) |
| 43 | 主线课 | `06-cache-mq-security-observability` | 6 | Redis 与缓存基础 | [spec.md](<specs/06-cache-mq-security-observability/Redis 与缓存基础/spec.md>) | [tasks.md](<specs/06-cache-mq-security-observability/Redis 与缓存基础/tasks.md>) |
| 44 | 主线课 | `06-cache-mq-security-observability` | 6 | 缓存一致性与常见故障 | [spec.md](<specs/06-cache-mq-security-observability/缓存一致性与常见故障/spec.md>) | [tasks.md](<specs/06-cache-mq-security-observability/缓存一致性与常见故障/tasks.md>) |
| 45 | 主线课 | `06-cache-mq-security-observability` | 6 | 商品缓存实验 | [spec.md](<specs/06-cache-mq-security-observability/商品缓存实验/spec.md>) | [tasks.md](<specs/06-cache-mq-security-observability/商品缓存实验/tasks.md>) |
| 46 | 主线课 | `06-cache-mq-security-observability` | 6 | Promise 与消息队列 | [spec.md](<specs/06-cache-mq-security-observability/Promise 与消息队列/spec.md>) | [tasks.md](<specs/06-cache-mq-security-observability/Promise 与消息队列/tasks.md>) |
| 47 | 主线课 | `06-cache-mq-security-observability` | 6 | RabbitMQ 发送与消费 | [spec.md](<specs/06-cache-mq-security-observability/RabbitMQ 发送与消费/spec.md>) | [tasks.md](<specs/06-cache-mq-security-observability/RabbitMQ 发送与消费/tasks.md>) |
| 48 | 主线课 | `06-cache-mq-security-observability` | 6 | 消息重试与重复消费 | [spec.md](<specs/06-cache-mq-security-observability/消息重试与重复消费/spec.md>) | [tasks.md](<specs/06-cache-mq-security-observability/消息重试与重复消费/tasks.md>) |
| 49 | 主线课 | `06-cache-mq-security-observability` | 6 | Session 与 JWT | [spec.md](<specs/06-cache-mq-security-observability/Session 与 JWT/spec.md>) | [tasks.md](<specs/06-cache-mq-security-observability/Session 与 JWT/tasks.md>) |
| 50 | 主线课 | `06-cache-mq-security-observability` | 6 | Spring Security 与 RBAC | [spec.md](<specs/06-cache-mq-security-observability/Spring Security 与 RBAC/spec.md>) | [tasks.md](<specs/06-cache-mq-security-observability/Spring Security 与 RBAC/tasks.md>) |
| 51 | 主线课 | `06-cache-mq-security-observability` | 6 | 常见 Web 安全 | [spec.md](<specs/06-cache-mq-security-observability/常见 Web 安全/spec.md>) | [tasks.md](<specs/06-cache-mq-security-observability/常见 Web 安全/tasks.md>) |
| 52 | 主线课 | `06-cache-mq-security-observability` | 6 | 单元测试与 Mockito | [spec.md](<specs/06-cache-mq-security-observability/单元测试与 Mockito/spec.md>) | [tasks.md](<specs/06-cache-mq-security-observability/单元测试与 Mockito/tasks.md>) |
| 53 | 主线课 | `06-cache-mq-security-observability` | 6 | 接口测试与 Testcontainers | [spec.md](<specs/06-cache-mq-security-observability/接口测试与 Testcontainers/spec.md>) | [tasks.md](<specs/06-cache-mq-security-observability/接口测试与 Testcontainers/tasks.md>) |
| 54 | 主线课 | `06-cache-mq-security-observability` | 6 | 日志、指标与链路 | [spec.md](<specs/06-cache-mq-security-observability/日志、指标与链路/spec.md>) | [tasks.md](<specs/06-cache-mq-security-observability/日志、指标与链路/tasks.md>) |
| 55 | 主线课 | `07-architecture-performance-reliability` | 7 | 分层、SOLID 与职责 | [spec.md](<specs/07-architecture-performance-reliability/分层、SOLID 与职责/spec.md>) | [tasks.md](<specs/07-architecture-performance-reliability/分层、SOLID 与职责/tasks.md>) |
| 56 | 主线课 | `07-architecture-performance-reliability` | 7 | 模块化单体 | [spec.md](<specs/07-architecture-performance-reliability/模块化单体/spec.md>) | [tasks.md](<specs/07-architecture-performance-reliability/模块化单体/tasks.md>) |
| 57 | 主线课 | `07-architecture-performance-reliability` | 7 | 重构与架构测试 | [spec.md](<specs/07-architecture-performance-reliability/重构与架构测试/spec.md>) | [tasks.md](<specs/07-architecture-performance-reliability/重构与架构测试/tasks.md>) |
| 58 | 主线课 | `07-architecture-performance-reliability` | 7 | 慢 SQL 与执行计划 | [spec.md](<specs/07-architecture-performance-reliability/慢 SQL 与执行计划/spec.md>) | [tasks.md](<specs/07-architecture-performance-reliability/慢 SQL 与执行计划/tasks.md>) |
| 59 | 主线课 | `07-architecture-performance-reliability` | 7 | N+1、连接池与缓存 | [spec.md](<specs/07-architecture-performance-reliability/N+1、连接池与缓存/spec.md>) | [tasks.md](<specs/07-architecture-performance-reliability/N+1、连接池与缓存/tasks.md>) |
| 60 | 主线课 | `07-architecture-performance-reliability` | 7 | 压测与接口优化 | [spec.md](<specs/07-architecture-performance-reliability/压测与接口优化/spec.md>) | [tasks.md](<specs/07-architecture-performance-reliability/压测与接口优化/tasks.md>) |
| 61 | 主线课 | `07-architecture-performance-reliability` | 7 | 超时设计 | [spec.md](<specs/07-architecture-performance-reliability/超时设计/spec.md>) | [tasks.md](<specs/07-architecture-performance-reliability/超时设计/tasks.md>) |
| 62 | 主线课 | `07-architecture-performance-reliability` | 7 | 重试、退避与熔断 | [spec.md](<specs/07-architecture-performance-reliability/重试、退避与熔断/spec.md>) | [tasks.md](<specs/07-architecture-performance-reliability/重试、退避与熔断/tasks.md>) |
| 63 | 主线课 | `07-architecture-performance-reliability` | 7 | Outbox 与最终一致性 | [spec.md](<specs/07-architecture-performance-reliability/Outbox 与最终一致性/spec.md>) | [tasks.md](<specs/07-architecture-performance-reliability/Outbox 与最终一致性/tasks.md>) |
| 64 | 主线课 | `07-architecture-performance-reliability` | 7 | Docker 与配置管理 | [spec.md](<specs/07-architecture-performance-reliability/Docker 与配置管理/spec.md>) | [tasks.md](<specs/07-architecture-performance-reliability/Docker 与配置管理/tasks.md>) |
| 65 | 主线课 | `07-architecture-performance-reliability` | 7 | CI/CD 与数据库迁移 | [spec.md](<specs/07-architecture-performance-reliability/CI／CD 与数据库迁移/spec.md>) | [tasks.md](<specs/07-architecture-performance-reliability/CI／CD 与数据库迁移/tasks.md>) |
| 66 | 主线课 | `07-architecture-performance-reliability` | 7 | 部署、灰度与回滚 | [spec.md](<specs/07-architecture-performance-reliability/部署、灰度与回滚/spec.md>) | [tasks.md](<specs/07-architecture-performance-reliability/部署、灰度与回滚/tasks.md>) |
| 67 | 主线课 | `08-project-and-production` | 8 | 需求拆解与 API Contract | [spec.md](<specs/08-project-and-production/需求拆解与 API Contract/spec.md>) | [tasks.md](<specs/08-project-and-production/需求拆解与 API Contract/tasks.md>) |
| 68 | 主线课 | `08-project-and-production` | 8 | 订单与库存核心流程 | [spec.md](<specs/08-project-and-production/订单与库存核心流程/spec.md>) | [tasks.md](<specs/08-project-and-production/订单与库存核心流程/tasks.md>) |
| 69 | 主线课 | `08-project-and-production` | 8 | 代码评审与并发修复 | [spec.md](<specs/08-project-and-production/代码评审与并发修复/spec.md>) | [tasks.md](<specs/08-project-and-production/代码评审与并发修复/tasks.md>) |
| 70 | 主线课 | `08-project-and-production` | 8 | 故障演练 | [spec.md](<specs/08-project-and-production/故障演练/spec.md>) | [tasks.md](<specs/08-project-and-production/故障演练/tasks.md>) |
| 71 | 主线课 | `08-project-and-production` | 8 | 运行手册与事故复盘 | [spec.md](<specs/08-project-and-production/运行手册与事故复盘/spec.md>) | [tasks.md](<specs/08-project-and-production/运行手册与事故复盘/tasks.md>) |
| 72 | 主线课 | `08-project-and-production` | 8 | 最终答辩 | [spec.md](<specs/08-project-and-production/最终答辩/spec.md>) | [tasks.md](<specs/08-project-and-production/最终答辩/tasks.md>) |
| 73 | 加餐课 | `04-spring-rest-and-data-access` | 4 | HTTP 完整旅程 | [spec.md](<specs/04-spring-rest-and-data-access/HTTP 完整旅程/spec.md>) | [tasks.md](<specs/04-spring-rest-and-data-access/HTTP 完整旅程/tasks.md>) |
| 74 | 加餐课 | `04-spring-rest-and-data-access` | 4 | API 契约与错误格式 | [spec.md](<specs/04-spring-rest-and-data-access/API 契约与错误格式/spec.md>) | [tasks.md](<specs/04-spring-rest-and-data-access/API 契约与错误格式/tasks.md>) |
| 75 | 加餐课 | `07-architecture-performance-reliability` | 7 | 需求建模与状态机 | [spec.md](<specs/07-architecture-performance-reliability/需求建模与状态机/spec.md>) | [tasks.md](<specs/07-architecture-performance-reliability/需求建模与状态机/tasks.md>) |
| 76 | 加餐课 | `03-sql-and-database` | 3 | 隔离级别、行锁与死锁 | [spec.md](<specs/03-sql-and-database/隔离级别、行锁与死锁/spec.md>) | [tasks.md](<specs/03-sql-and-database/隔离级别、行锁与死锁/tasks.md>) |
| 77 | 加餐课 | `03-sql-and-database` | 3 | 数据库迁移与兼容改动 | [spec.md](<specs/03-sql-and-database/数据库迁移与兼容改动/spec.md>) | [tasks.md](<specs/03-sql-and-database/数据库迁移与兼容改动/tasks.md>) |
| 78 | 加餐课 | `02-oop-testing-engineering` | 2 | 测试策略与真实依赖 | [spec.md](<specs/02-oop-testing-engineering/测试策略与真实依赖/spec.md>) | [tasks.md](<specs/02-oop-testing-engineering/测试策略与真实依赖/tasks.md>) |
| 79 | 加餐课 | `06-cache-mq-security-observability` | 6 | Linux 与服务排查 | [spec.md](<specs/06-cache-mq-security-observability/Linux 与服务排查/spec.md>) | [tasks.md](<specs/06-cache-mq-security-observability/Linux 与服务排查/tasks.md>) |
| 80 | 加餐课 | `06-cache-mq-security-observability` | 6 | 安全、隐私与依赖风险 | [spec.md](<specs/06-cache-mq-security-observability/安全、隐私与依赖风险/spec.md>) | [tasks.md](<specs/06-cache-mq-security-observability/安全、隐私与依赖风险/tasks.md>) |
| 81 | 加餐课 | `06-cache-mq-security-observability` | 6 | SLO、告警与事故复盘 | [spec.md](<specs/06-cache-mq-security-observability/SLO、告警与事故复盘/spec.md>) | [tasks.md](<specs/06-cache-mq-security-observability/SLO、告警与事故复盘/tasks.md>) |
| 82 | 加餐课 | `07-architecture-performance-reliability` | 7 | Outbox、Saga 与对账 | [spec.md](<specs/07-architecture-performance-reliability/Outbox、Saga 与对账/spec.md>) | [tasks.md](<specs/07-architecture-performance-reliability/Outbox、Saga 与对账/tasks.md>) |
| 83 | 加餐课 | `08-project-and-production` | 8 | 文件上传、Excel 与批处理 | [spec.md](<specs/08-project-and-production/文件上传、Excel 与批处理/spec.md>) | [tasks.md](<specs/08-project-and-production/文件上传、Excel 与批处理/tasks.md>) |
| 84 | 加餐课 | `08-project-and-production` | 8 | 遗留代码、重构与 ADR | [spec.md](<specs/08-project-and-production/遗留代码、重构与 ADR/spec.md>) | [tasks.md](<specs/08-project-and-production/遗留代码、重构与 ADR/tasks.md>) |
| 85 | 选学课 | `04-spring-rest-and-data-access` | 4 | Bean 生命周期 | [spec.md](<specs/04-spring-rest-and-data-access/Bean 生命周期/spec.md>) | [tasks.md](<specs/04-spring-rest-and-data-access/Bean 生命周期/tasks.md>) |
| 86 | 选学课 | `04-spring-rest-and-data-access` | 4 | AOP 与代理 | [spec.md](<specs/04-spring-rest-and-data-access/AOP 与代理/spec.md>) | [tasks.md](<specs/04-spring-rest-and-data-access/AOP 与代理/tasks.md>) |
| 87 | 选学课 | `04-spring-rest-and-data-access` | 4 | 事务实现原理 | [spec.md](<specs/04-spring-rest-and-data-access/事务实现原理/spec.md>) | [tasks.md](<specs/04-spring-rest-and-data-access/事务实现原理/tasks.md>) |
| 88 | 选学课 | `04-spring-rest-and-data-access` | 4 | Spring MVC 请求流程 | [spec.md](<specs/04-spring-rest-and-data-access/Spring MVC 请求流程/spec.md>) | [tasks.md](<specs/04-spring-rest-and-data-access/Spring MVC 请求流程/tasks.md>) |
| 89 | 选学课 | `05-transaction-concurrency-jvm` | 5 | 类加载与 JIT | [spec.md](<specs/05-transaction-concurrency-jvm/类加载与 JIT/spec.md>) | [tasks.md](<specs/05-transaction-concurrency-jvm/类加载与 JIT/tasks.md>) |
| 90 | 选学课 | `05-transaction-concurrency-jvm` | 5 | GC 收集器细节 | [spec.md](<specs/05-transaction-concurrency-jvm/GC 收集器细节/spec.md>) | [tasks.md](<specs/05-transaction-concurrency-jvm/GC 收集器细节/tasks.md>) |
| 91 | 选学课 | `05-transaction-concurrency-jvm` | 5 | 堆转储与 MAT | [spec.md](<specs/05-transaction-concurrency-jvm/堆转储与 MAT/spec.md>) | [tasks.md](<specs/05-transaction-concurrency-jvm/堆转储与 MAT/tasks.md>) |
| 92 | 选学课 | `05-transaction-concurrency-jvm` | 5 | JVM 性能调优 | [spec.md](<specs/05-transaction-concurrency-jvm/JVM 性能调优/spec.md>) | [tasks.md](<specs/05-transaction-concurrency-jvm/JVM 性能调优/tasks.md>) |
| 93 | 选学课 | `05-transaction-concurrency-jvm` | 5 | Java Memory Model | [spec.md](<specs/05-transaction-concurrency-jvm/Java Memory Model/spec.md>) | [tasks.md](<specs/05-transaction-concurrency-jvm/Java Memory Model/tasks.md>) |
| 94 | 选学课 | `05-transaction-concurrency-jvm` | 5 | `synchronized`、CAS 与 AQS | [spec.md](<specs/05-transaction-concurrency-jvm/synchronized、CAS 与 AQS/spec.md>) | [tasks.md](<specs/05-transaction-concurrency-jvm/synchronized、CAS 与 AQS/tasks.md>) |
| 95 | 选学课 | `05-transaction-concurrency-jvm` | 5 | 锁与线程池调优 | [spec.md](<specs/05-transaction-concurrency-jvm/锁与线程池调优/spec.md>) | [tasks.md](<specs/05-transaction-concurrency-jvm/锁与线程池调优/tasks.md>) |
| 96 | 选学课 | `05-transaction-concurrency-jvm` | 5 | 虚拟线程与异步选择 | [spec.md](<specs/05-transaction-concurrency-jvm/虚拟线程与异步选择/spec.md>) | [tasks.md](<specs/05-transaction-concurrency-jvm/虚拟线程与异步选择/tasks.md>) |
| 97 | 选学课 | `07-architecture-performance-reliability` | 7 | 领域边界与统一语言 | [spec.md](<specs/07-architecture-performance-reliability/领域边界与统一语言/spec.md>) | [tasks.md](<specs/07-architecture-performance-reliability/领域边界与统一语言/tasks.md>) |
| 98 | 选学课 | `07-architecture-performance-reliability` | 7 | 聚合、状态机与业务规则 | [spec.md](<specs/07-architecture-performance-reliability/聚合、状态机与业务规则/spec.md>) | [tasks.md](<specs/07-architecture-performance-reliability/聚合、状态机与业务规则/tasks.md>) |
| 99 | 选学课 | `07-architecture-performance-reliability` | 7 | 依赖方向与架构测试 | [spec.md](<specs/07-architecture-performance-reliability/依赖方向与架构测试/spec.md>) | [tasks.md](<specs/07-architecture-performance-reliability/依赖方向与架构测试/tasks.md>) |
| 100 | 选学课 | `07-architecture-performance-reliability` | 7 | 模块化单体演进 | [spec.md](<specs/07-architecture-performance-reliability/模块化单体演进/spec.md>) | [tasks.md](<specs/07-architecture-performance-reliability/模块化单体演进/tasks.md>) |
| 101 | 选学课 | `07-architecture-performance-reliability` | 7 | 微服务拆分条件 | [spec.md](<specs/07-architecture-performance-reliability/微服务拆分条件/spec.md>) | [tasks.md](<specs/07-architecture-performance-reliability/微服务拆分条件/tasks.md>) |
| 102 | 选学课 | `07-architecture-performance-reliability` | 7 | 网关、发现与配置 | [spec.md](<specs/07-architecture-performance-reliability/网关、发现与配置/spec.md>) | [tasks.md](<specs/07-architecture-performance-reliability/网关、发现与配置/tasks.md>) |
| 103 | 选学课 | `07-architecture-performance-reliability` | 7 | 服务契约与版本演进 | [spec.md](<specs/07-architecture-performance-reliability/服务契约与版本演进/spec.md>) | [tasks.md](<specs/07-architecture-performance-reliability/服务契约与版本演进/tasks.md>) |
| 104 | 选学课 | `07-architecture-performance-reliability` | 7 | 分布式追踪与故障隔离 | [spec.md](<specs/07-architecture-performance-reliability/分布式追踪与故障隔离/spec.md>) | [tasks.md](<specs/07-architecture-performance-reliability/分布式追踪与故障隔离/tasks.md>) |
| 105 | 选学课 | `07-architecture-performance-reliability` | 7 | Outbox 可靠消息 | [spec.md](<specs/07-architecture-performance-reliability/Outbox 可靠消息/spec.md>) | [tasks.md](<specs/07-architecture-performance-reliability/Outbox 可靠消息/tasks.md>) |
| 106 | 选学课 | `07-architecture-performance-reliability` | 7 | Saga 与补偿 | [spec.md](<specs/07-architecture-performance-reliability/Saga 与补偿/spec.md>) | [tasks.md](<specs/07-architecture-performance-reliability/Saga 与补偿/tasks.md>) |
| 107 | 选学课 | `07-architecture-performance-reliability` | 7 | TCC 与 Seata 取舍 | [spec.md](<specs/07-architecture-performance-reliability/TCC 与 Seata 取舍/spec.md>) | [tasks.md](<specs/07-architecture-performance-reliability/TCC 与 Seata 取舍/tasks.md>) |
| 108 | 选学课 | `07-architecture-performance-reliability` | 7 | 对账与“只处理一次” | [spec.md](<specs/07-architecture-performance-reliability/对账与“只处理一次”/spec.md>) | [tasks.md](<specs/07-architecture-performance-reliability/对账与“只处理一次”/tasks.md>) |
| 109 | 选学课 | `06-cache-mq-security-observability` | 6 | Redis 数据结构与持久化 | [spec.md](<specs/06-cache-mq-security-observability/Redis 数据结构与持久化/spec.md>) | [tasks.md](<specs/06-cache-mq-security-observability/Redis 数据结构与持久化/tasks.md>) |
| 110 | 选学课 | `06-cache-mq-security-observability` | 6 | Redis 集群与分布式锁 | [spec.md](<specs/06-cache-mq-security-observability/Redis 集群与分布式锁/spec.md>) | [tasks.md](<specs/06-cache-mq-security-observability/Redis 集群与分布式锁/tasks.md>) |
| 111 | 选学课 | `06-cache-mq-security-observability` | 6 | MQ 存储与消费组 | [spec.md](<specs/06-cache-mq-security-observability/MQ 存储与消费组/spec.md>) | [tasks.md](<specs/06-cache-mq-security-observability/MQ 存储与消费组/tasks.md>) |
| 112 | 选学课 | `06-cache-mq-security-observability` | 6 | 限流、降级与背压 | [spec.md](<specs/06-cache-mq-security-observability/限流、降级与背压/spec.md>) | [tasks.md](<specs/06-cache-mq-security-observability/限流、降级与背压/tasks.md>) |
| 113 | 选学课 | `07-architecture-performance-reliability` | 7 | Kubernetes 基础 | [spec.md](<specs/07-architecture-performance-reliability/Kubernetes 基础/spec.md>) | [tasks.md](<specs/07-architecture-performance-reliability/Kubernetes 基础/tasks.md>) |
| 114 | 选学课 | `07-architecture-performance-reliability` | 7 | Service Mesh 与服务治理 | [spec.md](<specs/07-architecture-performance-reliability/Service Mesh 与服务治理/spec.md>) | [tasks.md](<specs/07-architecture-performance-reliability/Service Mesh 与服务治理/tasks.md>) |
| 115 | 选学课 | `07-architecture-performance-reliability` | 7 | 扩缩容与灰度发布 | [spec.md](<specs/07-architecture-performance-reliability/扩缩容与灰度发布/spec.md>) | [tasks.md](<specs/07-architecture-performance-reliability/扩缩容与灰度发布/tasks.md>) |
| 116 | 选学课 | `07-architecture-performance-reliability` | 7 | 云原生成本与可靠性 | [spec.md](<specs/07-architecture-performance-reliability/云原生成本与可靠性/spec.md>) | [tasks.md](<specs/07-architecture-performance-reliability/云原生成本与可靠性/tasks.md>) |
