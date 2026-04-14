import {EntityContextType} from '@dpdfe/language-parser';

export const HOVER_TOTLE_LUT = {
    [EntityContextType.DATABASE]: '库名',
    [EntityContextType.TABLE]: '表名',
    [EntityContextType.COLUMN]: '字段名',
    [EntityContextType.ALIAS]: '别名',
    [EntityContextType.KEY_WORD]: '关键字',
    [EntityContextType.CUSTOM_VARIABLE]: '自定义函数',
};
