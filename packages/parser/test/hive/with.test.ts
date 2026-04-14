import {describe, expect, it} from 'vitest';
import {getColumnNames, getLabels} from './utils/common-case';

// 参考自 https://cwiki.apache.org/confluence/display/Hive/LanguageManual+SortBy
// 由copilot辅助生成

describe('with语法 相关补全', () => {
    it('基本cte语法补全tb name', async () => {
        const sql = 'with cte_name as (select * from t1) select * from ';
        const cursor = {
            lineNumber: 1,
            column: sql.length + 1,
        };
        const labels = await getLabels(sql, cursor);
        expect(labels).toEqual(expect.arrayContaining(['cte_name']));
    });

    it('基本cte语法补全tb name', async () => {
        const sql = `WITH dp AS (SELECT dt, kv['oa'] as oa,
                    case kv['page']
                    when 'dp_h5_task_detail' then 'H5 任务详情页'
                    when 'dp_pc_task_detail' then 'PC 任务详情页'
                    when 'dp_pc_task_edit' then 'PC 任务编辑页'
                    end as page,
                    kv['action'] as action,
                    FROM_UNIXTIME(FLOOR(dt_ts_event / 1000)) as event_time
                FROM
                    T1
                WHERE
                    1 = 1
                    AND dt >= '\${#date(0,0,-30):yyyyMMdd#}' -- 仅统计30天内的数据
                    AND (WEEKDAY (dt) = 5 OR WEEKDAY (dt) = 6) -- 周末
                    AND kv['page'] like 'dp_%'  -- 仅DP的数据，不要数据探查、万象等其他产品的埋点
                    AND length(kv['page']) > 0
                    AND length(kv['action']) > 0
                )
                SELECT * from (
                SELECT page, '用户量' as type, count(distinct oa) oa_cnt
                FROM dp
                group by page

                union all

                SELECT page, '使用量' as type, count(1) cnt
                FROM dp
                group by page
                ) t
                order by  type, page`;
        const cursor = {
            lineNumber: 1,
            column: 'WITH dp AS (SELECT dt,'.length + 1,
        };
        const labels = await getLabels(sql, cursor);
        expect(labels).toEqual(expect.arrayContaining(getColumnNames('T1')));
    });
});
