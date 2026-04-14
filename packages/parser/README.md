# 依赖

这里包含了整个语法补全的全部逻辑。

使用的 `antlr4ng` + `antlr4-c3`进行语法预测的。

`antlr4-c3`: [https://github.com/mike-lischke/antlr4-c3](https://github.com/mike-lischke/antlr4-c3)

`antlr4ng`: [https://github.com/mike-lischke/antlr4ng](https://github.com/mike-lischke/antlr4ng)

具体的使用方法可以查看相关项目的README.md文件。

# Completer

补全的思路：

1. 分析语法文件找到需要匹配的搜索词，修改语法文件支持语法缺省。

2. 将缺省词放入c3的目标里，进行预测匹配。找到匹配的token和rules。

```typescript
const core = new CodeCompletionCore(this.parser);

const candidates = core.collectCandidates(tokenIndex);
```

3. 根据rules和token，进入到对应的补全逻辑中。

4. 将输入内容匹配visitor或者listener逻辑，匹配出目标位置的定位、上下文信息。

5. 根据上下文信息输出补全内容。

6. 请求后端接口返回匹配词。

# Test

新增加的语法逻辑，可能不支持旧有逻辑，请在上线前，执行 `pnpm run test` 保证兼容性。

# Install

发版 `yarn pub`

# 方法

1. `genMetaInfo` 获取当前SQL中meta信息

2. `completionsFor` 获取补全字段

3. `genCursorToken` 获取当前cursor对应的token信息

4. `genCursorSQL` 获取当前cursor对应的SQL


