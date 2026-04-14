import * as antlr from 'antlr4ng';
import {SelectElementsContext} from '../../grammar/mysql/predict/MySqlPredictParser';
import {VisitRulePosition, TableType, ColumnType} from '../types/interface';

export enum QueryType {
    Element = 'element',
    FromClause = 'from_clause',
    Default = 'default',
}

export interface QueryRange<T = antlr.ParserRuleContext>
    extends VisitRulePosition<T> {
    key: string;
    type?: QueryType;
    tables: TableType[];
    columns: ColumnType[];
    queries: QueryRange[];
    elements: ColumnType<SelectElementsContext>[];
}
