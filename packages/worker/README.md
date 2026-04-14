这是一个用来通过worker安装language补全工具的包。

语言目标只支持 `Hive`、`MySQL`、`SparkSQL`、`StarRocks`。

其中sparkSQL使用了hive的解析语法，starRocks使用了MySQL的解析语法


**使用方法如下：**

```typescript

import worker, {Environment} from '@dpdfe/language-worker';

/** 接入worker */
const language_worker = await worker(
    language_id: LanguageId,
    getSuggestions: GetSuggestionsParams,
    Environment.production
);

/** 调用预测方法 */
const text_suggestions = await language_worker.completionsFor(
    value,
    position,
);

```


```typescript

/**
 * 支持的语言 id
 */
export enum LanguageId {
    mysql = 'mysql',
    hive = 'hive',
}

```

支持通过接口获取推荐词，具体方法参数和返回值信息请查看当前项目TS interface。

```typescript

/**
 * 支持通过接口获取推荐词
 **/
export type GetSuggestionsParams = (
    prefix: string,
    type: SuggestionType,
    context?: SuggestionContext[],
) => Promise<AjaxRes<SuggestionsResponse[]>>;


```


多环境发布（暂不支持区分项目环境，后期希望不区分项目全量更新）：

**本地开发：**

在调用项目里将env更改为`Environment.development`，同时在language worker中启动`pnpm run dev:worker | pnpm run dev:worker:hive | pnpm run dev:worker:mysql `，会使用 `http://localhost:33333` 地址实时编译的worker。

**测试环境:**

使用`yarn pub:worker` 发布到测试环境。

**线上环境：**

使用`yarn pub:worker` 发布到线上环境。

```typescript

export enum Environment {
    /**
     * 开发环境
     */
    development = 'development',
    /**
     * 测试环境
     */
    test = 'test',
    /**
     * 生产环境
     */
    production = 'production',
}

```
