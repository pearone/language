# antlr4 语言集

支持 MySQL 语法 + HiveSQL 语法

## 语法文件

因为使用的是antlr4ng，可以用作者修改过的 [https://github.com/mike-lischke/grammars-v4](https://github.com/mike-lischke/grammars-v4) 语法文件。

作者因为使用mysql语法作为测试集，语法集是比较复杂且完备的。

导致可能在开发过程中，预测树first集合和follow集合会有重复，解析器会执行多次回溯或者不满足LL(1)的条件，可以使用袋鼠云的语法文件[https://github.com/DTStack/dt-sql-parser/tree/main/src/grammar](https://github.com/DTStack/dt-sql-parser/tree/main/src/grammar)。

语法过程中都会有不满足特定需求的情况，最好不要进行手动修改，可能会使逻辑断裂，影响其他的预测分支。

优化方法1:

减少嵌套的深度，对语法文件内容进行裁剪，用支持当前语法的最小层级进行匹配。

优化方法2:

忽略中间语法元素。例如下方的HiveSQL支持不检测select column输入内容，可以通过正则中的`?`处理。

```
HiveParser.g4 里需要改动以下内容以支持 SELECT FROM 提示

selectClause
: KW_SELECT QUERY_HINT? (all_distinct? selectList | KW_TRANSFORM selectTrfmClause)?
```


## Install

因为在开发过程中，会通过修改语法结构来进行预测节点的匹配和忽略逻辑，所以grammar语言会频繁改动。

一开始使用了npm包的方式接入到parser中使用。

```shell
pnpm install @dpdfe/language-grammar
```

后期为了处理频繁改动产生的发版问题，支持通过`pnpm run build:mysql`，`pnpm run build:hive`生成包含listener、visitor的语法文件，并拷贝到parser到grammar目录中。

⚠️注意：因为grammar中的index导出文件是手动生成的，最好不要直接删除grammar目录，可能会产生不必要的问题。
