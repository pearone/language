import * as monaco from 'monaco-editor-core';
import {worker} from 'monaco-editor-core';
import {LanguageServiceDefaults} from './register';
import {HiveSQLCompleter, MySQLCompleter} from '@dpdfe/language-parser';
import {
    getTableNamesByDataBase,
    getColumnsByTable,
    getDataBaseByPrefix,
} from './utils';

export class BaseSQLWorker {
    protected _ctx: worker.IWorkerContext;
    protected _data: LanguageServiceDefaults;
    completer: HiveSQLCompleter | MySQLCompleter | null;

    /** constructor */
    constructor(
        ctx: worker.IWorkerContext,
        createData: LanguageServiceDefaults,
    ) {
        this._ctx = ctx;
        this._data = createData;
    }

    /**
     * 获取补全推荐的所有字段
     * @param code
     * @param position
     * @returns
     */
    async completionsFor(code: string, cursor: monaco.Position) {
        return this.completer!.completionsFor(code, cursor);
    }

    /**
     * 获取当前sql上下文中的库表信息
     * @param sql sql语句
     * @param cursor
     * @returns
     */
    async genMetaInfo(sql: string, cursor: monaco.Position) {
        return this.completer!.genMetaInfo(sql, cursor);
    }

    /**
     * 获取cursor位置实体信息
     * @param sql - sql语句
     * @param cursor - 鼠标位置
     * @returns
     */
    async genEntityByCursor(sql: string, cursor: monaco.Position) {
        return this.completer!.genEntityByCursor(sql, cursor);
    }

    /**
     * 获取当前cursor的token
     * @param sql sql语句
     * @param cursor
     * @returns
     */
    async genCursorToken(sql: string, cursor: monaco.Position) {
        return this.completer!.genCursorToken(sql, cursor);
    }

    /**
     * 获取当前cursor的SQL
     * @param sql sql语句
     * @param cursor
     * @returns
     */
    async genCursorSQL(sql: string, cursor: monaco.Position, replace: string) {
        return this.completer!.genCursorSQL(sql, cursor, replace);
    }

    /**
     * 获取当前cursor的SQL
     * @param sql sql语句
     * @param cursor
     * @returns
     */
    async genSubQueryByCursor(sql: string, cursor: monaco.Position) {
        return this.completer!.genSubQueryByCursor(sql, cursor);
    }
}

export class HiveSQLWorker extends BaseSQLWorker {
    constructor(
        ctx: worker.IWorkerContext,
        createData: LanguageServiceDefaults,
    ) {
        super(ctx, createData);

        this.completer = new HiveSQLCompleter({
            getTableNamesByDataBase,
            getColumnsByTable,
            getDataBaseByPrefix,
        });
    }
}

export class MySQLWorker extends BaseSQLWorker {
    constructor(
        ctx: worker.IWorkerContext,
        createData: LanguageServiceDefaults,
    ) {
        super(ctx, createData);

        this.completer = new MySQLCompleter({
            getTableNamesByDataBase,
            getColumnsByTable,
            getDataBaseByPrefix,
        });
    }
}
