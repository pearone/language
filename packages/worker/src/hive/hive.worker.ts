import {
    Cursor,
    HiveSQLCompleter,
    SQLCompleterConfig,
} from '@dpdfe/language-parser';
import {expose} from 'comlink';
import {getConf} from '../constant';
import {GetSuggestionsParams} from '../interface';

class HiveWorker {
    /** 触发器 */
    completer: HiveSQLCompleter | null;

    async init(getSuggestions: GetSuggestionsParams) {
        this.completer = new HiveSQLCompleter(
            getConf(getSuggestions) as SQLCompleterConfig,
        );
    }

    /**
     * 获取补全推荐的所有字段
     * @param code 文本
     * @param cursor 光标位置
     * @returns
     */
    async completionsFor(code: string, cursor: Cursor) {
        return await this.completer?.completionsFor(code, cursor);
    }

    /**
     * 获取当前sql上下文中的库表信息
     * @param sql sql语句
     * @param cursor
     * @returns
     */
    async genMetaInfo(sql: string, cursor: Cursor) {
        return await this.completer?.genMetaInfo(sql, cursor);
    }

    /**
     * 获取当前cursor的实体信息
     * @param sql sql语句
     * @param cursor
     * @returns
     */
    async genEntityByCursor(sql: string, cursor: Cursor) {
        return await this.completer?.genEntityByCursor(sql, cursor);
    }

    /**
     * 获取当前cursor的子查询信息
     * @param sql sql语句
     * @param cursor
     * @returns
     */
        async genSubQueryByCursor(sql: string, cursor: Cursor) {
            return await this.completer?.genSubQueryByCursor(sql, cursor);
        }

    /**
     * 获取当前cursor的token
     * @param sql sql语句
     * @param cursor
     * @returns
     */
    async genCursorToken(sql: string, cursor: Cursor) {
        return await this.completer?.genCursorToken(sql, cursor);
    }

    /**
     * 获取当前cursor的sql
     * @param sql sql语句
     * @param cursor
     * @returns
     */
    async genCursorSQL(sql: string, cursor: Cursor, replace: string) {
        return await this.completer?.genCursorSQL(sql, cursor, replace);
    }
}

expose(new HiveWorker());
