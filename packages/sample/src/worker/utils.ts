export async function getTableNamesByDataBase(prefix: string, db?: string) {
    console.log(`获取了表名 db为${db}, prefix为${prefix}`);

    return new Promise<{name: string; info: {}}[]>((res) => {
        res(
            Array.from(
                {length: 3},
                (_, idx) => 'table' + idx + '_' + prefix.trim().toLowerCase(),
            ).map((item) => ({
                name: `${item}${db ? '_' + db.toLowerCase() : ''}`,
                info: {},
            })),
        );
    });
}

/** 测试用
 * 测试通过表名获取虚假字段名列表
 **/
export async function getColumnsByTable(
    tb_name: string,
    prefix: string,
    db?: string,
) {
    console.log(
        `获取了字段名 tb_name为${tb_name}, prefix为${prefix}, db为${db}`,
    );

    return new Promise<{name: string; info: {}}[]>((res) => {
        res(
            Array.from(
                {length: 3},
                (_, idx) =>
                    'col' + idx + '_' + tb_name.toLowerCase() + prefix?.trim(),
            ).map((item) => ({
                name: `${item}${db ? '_' + db.toLowerCase() : ''}`,
                info: {},
            })),
        );
    });
}

/** 测试用
 * 测试获取虚假库名列表
 **/
export async function getDataBaseByPrefix(prefix: string) {
    console.log(`获取了库名 prefix为${prefix}`);
    return new Promise<{name: string; info: {}}[]>((res) => {
        res(
            Array.from({length: 3}, (_, idx) => 'db' + idx).map((item) => ({
                name: `${item}${'_' + prefix.trim().toLowerCase()}`,
                info: {},
            })),
        );
    });
}
