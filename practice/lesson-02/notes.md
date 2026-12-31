# 第 2 课学习记录：Maven 与依赖管理

## 初始判断

- `package.json` 对应 Maven 的项目和依赖配置文件。
- `node_modules` 最初被理解为 Maven 下载的项目文件；实际上它更接近 Maven 本地依赖仓库。
- `npm install`、`npm test`、`npm run build` 对应 Maven 的依赖解析、测试和打包动作。
- 仍不确定：Maven 如何执行多个构建阶段，以及它如何保证团队使用一致的依赖版本。

## 核心结论

- Maven 项目根目录必须有 `pom.xml`。Maven 只会在当前目录查找项目，不会自动递归寻找子目录。
- Maven 依赖使用 `groupId:artifactId:version` 坐标定位，例如 `org.junit.jupiter:junit-jupiter:5.11.4`。
- `pom.xml` 是采购清单，声明项目配置、直接依赖和版本；Maven 从仓库下载 JAR，并缓存到本地 `~/.m2/repository`。
- `pom.xml` 的依赖声明不等于完整的依赖锁定。真实项目还需要依赖管理、BOM、内部仓库和 CI 来保证间接依赖与构建环境一致。
- Maven 默认构建生命周期包含 `compile`、`test`、`package` 等阶段。
- `mvn test` 执行到测试阶段：编译主代码、编译测试代码、运行测试。
- `mvn package` 执行到打包阶段：编译、测试之后生成 `target/lesson-02-1.0.0.jar`。
- 项目使用 Java 8，因此 `pom.xml` 配置 `source` 和 `target` 为 `1.8`；不能在实际的 JDK 8 `javac` 上使用 `--release`。
- 编译产物 `target/` 可以重新生成，必须通过 `.gitignore` 排除在 Git 之外。

## 课堂实践

- 环境：Eclipse Temurin OpenJDK `1.8.0_514`、Apache Maven `3.9.9`。
- 项目坐标：`com.example:lesson-02:1.0.0`。
- 主代码：`src/main/java/com/example/lesson02/Greeting.java`。
- 测试：`src/test/java/com/example/lesson02/GreetingTest.java`。
- 执行命令：

```bash
mvn clean package
```

- 结果：`Tests run: 1, Failures: 0, Errors: 0`，生成 `target/lesson-02-1.0.0.jar`。
- 字节码检查：`major version: 52`，对应 Java 8。
- `.gitignore` 使用 `target/`，避免提交可以重复生成的 Maven 产物。

## 故障记录

- 现象：把 JUnit 版本改为 `99.99.99` 后执行 `mvn clean test`，Maven 在依赖解析阶段返回 `BUILD FAILURE`。
- 错误证据：`Could not find artifact org.junit.jupiter:junit-jupiter:jar:99.99.99 in central`。
- 原因：`pom.xml` 声明了 Maven 中央仓库中不存在的依赖版本。
- 排查入口：先看错误中的 `groupId:artifactId:version`，再检查 `pom.xml` 中对应的依赖或版本属性。
- 修复：把 `<junit.version>` 恢复为 `5.11.4`，重新执行 `mvn clean test`。
- 修复结果：`Tests run: 1, Failures: 0, Errors: 0`。

## 口头复述

> `mvn test` 会编译主代码、编译测试代码并运行测试。`mvn package` 会在编译和测试通过后继续把项目打包成 JAR。`pom.xml` 是项目的采购清单，Maven 根据其中的坐标从仓库获取依赖并缓存到本地仓库。

## 比喻边界

“采购清单和统一仓库”只解释了依赖声明、下载和缓存。Maven 还定义项目目录约定、插件和构建生命周期，并负责决定编译、测试和打包的执行顺序。

## 迁移判断

五个人共同开发一个新的 Java 服务时应该使用 Maven。若不用统一构建工具，依赖版本、运行命令和编译环境容易不一致，间接依赖也更难管理。引入 Maven 后仍需要统一 JDK、仓库配置和 CI 干净构建才能降低“本机正常、线上失败”的风险；成本是学习生命周期和插件、处理依赖冲突以及依赖仓库的可用性。

## 待追问

- Maven 中的 `dependencyManagement`、BOM 如何管理间接依赖，它们与前端 lockfile 的相同点和区别是什么？
- 团队项目如何使用 Maven Wrapper 和 CI 固定 Maven 版本并复现 Java 8 构建？
