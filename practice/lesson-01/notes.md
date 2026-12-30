# 第 1 课学习记录：JDK、JVM 与编译运行

## 初始判断

- JavaScript 通常由运行时直接执行，Java 需要先用 `javac` 编译成字节码。
- 需要继续确认：现代 JavaScript 是否完全解释执行，以及字节码如何变成机器指令。

## 核心结论

- 现代 JavaScript 引擎也会使用内部字节码和 JIT；不能简单地把 JavaScript 归为纯解释型语言。
- `javac` 负责语法和类型等静态检查，并把 `.java` 编译成 `.class` 字节码。
- JVM 负责加载、验证和执行字节码，并通过解释器或 JIT 转换为当前平台可执行的操作。
- `.class` 字节码可以跨平台，但运行时需要与操作系统和 CPU 架构匹配的 JRE；JRE 中包含对应平台的 JVM 和核心类库。
- 比喻的边界：半成品可以通用，但每个平台的 JRE/JVM 仍需要单独适配。

## 课堂实践

- [Hello.java](Hello.java) 经 `javac` 编译成 `Hello.class`。
- 执行 `java Hello` 输出：`Hello, Java!`
- `javap -c` 显示 `.class` 中保存的是 `getstatic`、`ldc`、`invokevirtual` 等 JVM 字节码指令。

## 失败记录

### 编译期失败

- 现象：`Broken.java:3: error: ';' expected`，`javac` 退出，没有生成新的 `.class`。
- 原因：`System.out.println("Broken")` 末尾缺少分号，源码没有通过语法检查。
- 排查入口：错误文件名、行号、错误信息和源代码位置。
- 修复：补上分号后重新编译并执行，输出 `Broken`。

### 运行期失败

- 现象：执行 `java RuntimeFailure` 时抛出 `ArrayIndexOutOfBoundsException: Index 0 out of bounds for length 0`。
- 原因：未传入参数时，JVM 传入的 `args` 是长度为 0 的数组，不是 `null`。
- 排查入口：异常类型、堆栈中的类名、方法名和源码行号。
- 验证：执行 `java RuntimeFailure hello`，正常输出 `hello`。

## 口头复述

> `javac` 用来把 `.java` 文件编译成 `.class` 文件并进行语法校验。JVM 解释字节码或者通过 JIT 编译执行。编译期错误会被 `javac` 提前发现，程序不会进入执行阶段。

## 适用边界

不同系统需要对应版本的 JRE；字节码跨平台不等于运行时环境完全平台无关。

## 待追问

- JVM 在什么条件下把字节码识别为热点代码，以及 JIT 编译后如何替换原来的解释执行路径？
