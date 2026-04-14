export {EntityContextType} from '@dpdfe/language-parser';
export {type EntityInfo} from '@dpdfe/language-parser';

export type GetSuggestionsParams = (
    prefix: string,
    type: SuggestionType,
    context?: SuggestionContext[],
) => Promise<AjaxRes<SuggestionsResponse[]>>;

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
     * 灰度环境
     */
    gray = 'gray',
    /**
     * 生产环境
     */
    production = 'production',
}

/**
 * 支持的语言 id
 */
export enum LanguageId {
    mysql = 'mysql',
    hive = 'hive',
    spark = 'spark',
    starrocks = 'starrocks',
    clickhouse = 'clickhouse',
}

/**
 * 返回值
 */
export interface AjaxRes<T> {
    data: T;
    status: number;
}

/**
 * 提示类型
 */
export enum SuggestionType {
    /**
     * 数据库
     */
    DATABASE = 'database',
    /**
     * 表
     */
    TABLE = 'table',
    /**
     * 字段
     */
    FIELD = 'field',
}

/**
 * 当前上下文中的库表名
 */
export interface SuggestionContext {
    /**
     * 数据库名
     */
    db?: string;
    /**
     * 表名
     */
    table?: string;
}

/**
 * getSuggestions返回值
 */
export interface SuggestionsResponseDetails {
    /**
     * 部门名称
     */
    business_short_name: string;
    /**
     * 表id
     */
    table_id: number;
    /**
     * 数据库
     */
    db: string;
    /**
     * 注释
     */
    comment: string;
    /**
     * 业务域
     */
    biz_domain_name: string;
    /**
     * 主题域
     */
    subject_domain_name: string;
    /**
     * 是否分区
     */
    is_partition: number;
    /**
     * 所属组织
     */
    org_name: string;
    /**
     * 字段类型
     */
    table: string;
    /**
     * 字段类型
     */
    type: string;
    /**
     * 字段注释
     */
    field_comment?: string;

    /**
     * 字段描述
     */
    field_desc?: string;
}

/**
 * getSuggestions返回值
 */
export type SuggestionsResponse =
    | {
          /**
           * 推荐类型，可以是 database、table 或 field
           */
          type: SuggestionType.DATABASE;
          /**
           * 名称
           */
          name: string;
          /**
           * 推荐详情
           */
          details: Omit<SuggestionsResponseDetails, 'business_short_name'>;
      }
    | {
          /**
           * 推荐类型，可以是 database、table 或 field
           */
          type: SuggestionType.TABLE;
          /**
           * 名称
           */
          name: string;
          /**
           * 推荐详情
           */
          details: Omit<
              SuggestionsResponseDetails,
              | 'table_id'
              | 'db'
              | 'comment'
              | 'business_short_name'
              | 'biz_domain_name'
              | 'subject_domain_name'
              | 'is_partition'
              | 'org_name'
          >;
      }
    | {
          /**
           * 推荐类型，可以是 database、table 或 field
           */
          type: SuggestionType.FIELD;
          /**
           * 名称
           */
          name: string;
          /**
           * 推荐详情
           */
          details: Omit<
              SuggestionsResponseDetails,
              'table' | 'db' | 'type' | 'comment'
          >;
      };
