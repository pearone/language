export const default_prefer_keywords = {
    SELECT: 'SELECT',
    'GROUP BY': 'GROUP BY',
    'ORDER BY': 'ORDER BY',
    LIMIT: 'LIMIT',
    JOIN: 'JOIN',
    'LEFT JOIN': 'LEFT JOIN',
    ON: 'ON',
    'INNER JOIN': 'INNER JOIN',
    ASC: 'ASC',
    DESC: 'DESC',
    WHERE: 'WHERE',
    FROM: 'FROM',
};

/** 寻找匹配的子语句区间（包含完全相等） */
export function inRangeEqual(
    range: {start: number; end: number},
    target: {start: number; end: number},
) {
    return range.start <= target.start && target.end <= range.end;
}

/** 寻找匹配的子语句区间（不完全相等） */
export function inRange(
    range: {start: number; end: number},
    target: {start: number; end: number},
) {
    return range.start < target.start && target.end <= range.end;
}

/** 寻找匹配的子语句区间 */
export function inTokenRange(
    range: {start: number; end: number},
    token: number,
) {
    if (range.start <= token && token <= range.end) {
        return true;
    }
    return false;
}

// 生成指定长度的随机字符串
export function randomString(length) {
    var result = '';
    var characters =
        'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
    var charactersLength = characters.length;

    for (var i = 0; i < length; i++) {
        var randomIndex = Math.floor(Math.random() * charactersLength);
        result += characters.charAt(randomIndex);
    }

    return result;
}
