# monaco editor plugin

技术方案：
monaco editor core + antlr4ng + antlr4-c3

![目标](./docs/目标.png)

语言支持：

-   ✅ hivesql
-   ✅ mysql
-   [ ] flink sql
-   [ ] spark sql

功能：

-   [ ] sql 模版
-   [ ] 多主题配色
-   [ ] 自动格式化
-   ✅ hover 提示
    -   [ ] 错误捕获
-   [ ] 语法高亮
    -   [ ] hivesql
    -   [ ] mysql
    -   [ ] flink sql
    -   [ ] spark sql
-   [ ] 智能题词
    -   ✅ 关键字
    -   [ ] 输入学词
    -   ✅ 动态联想

server：

-   [ ] client
    -   [ ] login
    -   [ ] table render

docs：

-   [ ] docs
-   [ ] vite
-   [ ] webpack

## Install

```shell
pnpm install @dpdfe/monaco-editor-language-plugin
```

