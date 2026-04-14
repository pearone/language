# 参考自 https://cwiki.apache.org/confluence/display/Hive

### Select Syntax

1. 基本的 SELECT 查询：

    ```sql
    SELECT * FROM t1;
    ```

2. 带有 WHERE 子句的查询：

    ```sql
    SELECT * FROM sales WHERE amount > 10 AND region = 'US';
    ```

3. 使用 ALL 和 DISTINCT 选项的查询：

    ```sql
    SELECT DISTINCT col1, col2 FROM t1;
    ```

4. 使用 PARTITIONED BY 子句的查询：

    ```sql
    SELECT page_views.*
    FROM page_views
    WHERE page_views.date >= '2008-03-01' AND page_views.date <= '2008-03-31';
    ```

5. 使用 JOIN 和 PARTITIONED BY 子句的查询：

    ```sql
    SELECT page_views.*
    FROM page_views JOIN dim_users
      ON (page_views.user_id = dim_users.id AND page_views.date >= '2008-03-01' AND page_views.date <= '2008-03-31');
    ```

6. 使用 HAVING 子句的查询：

    ```sql
    SELECT col1 FROM t1 GROUP BY col1 HAVING SUM(col2) > 10;
    ```

7. 使用 LIMIT 子句的查询：

    ```sql
    SELECT * FROM customers LIMIT 5;
    ```

8. 使用 LIMIT 子句的查询（指定偏移量和行数）：

    ```sql
    SELECT * FROM customers ORDER BY create_date LIMIT 2,5;
    ```

9. 使用 REGEX Column Specification 的查询：
    ```sql
    SELECT `(ds|hr)?+.+` FROM sales;
    ```

### GROUP BY

1. 简单示例：

    ```sql
    SELECT COUNT(*) FROM table2;
    ```

2. 统计不同性别的用户数量：

    ```sql
    INSERT OVERWRITE TABLE pv_gender_sum
    SELECT pv_users.gender, COUNT(DISTINCT pv_users.userid)
    FROM pv_users
    GROUP BY pv_users.gender;
    ```

3. 同时进行多个聚合操作：

    ```sql
    INSERT OVERWRITE TABLE pv_gender_agg
    SELECT pv_users.gender, COUNT(DISTINCT pv_users.userid), COUNT(*), SUM(DISTINCT pv_users.userid)
    FROM pv_users
    GROUP BY pv_users.gender;
    ```

4. 使用 GROUP BY 子句的查询语句：

    ```sql
    SELECT a, SUM(b)
    FROM t1
    GROUP BY a;
    ```

5. 不允许在 SELECT 子句中包含未在 GROUP BY 子句中列出的列：

    ```sql
    -- 下面的查询是不允许的
    -- SELECT a, b
    -- FROM t1
    -- GROUP BY a;
    ```

6. 多个 GROUP BY 插入操作：

    ```sql
    FROM pv_users
    INSERT OVERWRITE TABLE pv_gender_sum
      SELECT pv_users.gender, COUNT(DISTINCT pv_users.userid)
      GROUP BY pv_users.gender
    INSERT OVERWRITE DIRECTORY '/user/facebook/tmp/pv_age_sum'
      SELECT pv_users.age, COUNT(DISTINCT pv_users.userid)
      GROUP BY pv_users.age;
    ```

7. 开启 Map 端聚合：

    ```sql
    SET hive.map.aggr=true;
    SELECT COUNT(*) FROM table2;
    ```

### Order, Sort, Cluster, and Distribute By

1. 使用 ORDER BY 子句进行排序：

    ```sql
    SELECT expression1, expression2
    FROM src
    ORDER BY colName1 ASC, colName2 DESC NULLS LAST;
    ```

2. 使用 SORT BY 子句进行排序：

    ```sql
    SELECT expression1, expression2
    FROM src
    SORT BY colName1 ASC, colName2 DESC;
    ```

3. 使用 CLUSTER BY 子句进行分区并排序：

    ```sql
    SELECT col1, col2
    FROM t1
    CLUSTER BY col1;
    ```

4. 使用 DISTRIBUTE BY 子句进行分发并排序：

    ```sql
    SELECT col1, col2
    FROM t1
    DISTRIBUTE BY col1
    SORT BY col1 ASC, col2 DESC;
    ```

5. 在 MAP-REDUCE 脚本中使用 DISTRIBUTE BY 和 SORT BY：
    ```sql
    FROM (
      FROM pv_users
      MAP ( pv_users.userid, pv_users.date )
      USING 'map_script'
      AS c1, c2, c3
      DISTRIBUTE BY c2
      SORT BY c2, c1
    ) map_output
    INSERT OVERWRITE TABLE pv_users_reduced
      REDUCE ( map_output.c1, map_output.c2, map_output.c3 )
      USING 'reduce_script'
      AS date, COUNT;
    ```

### JOIN

1. 显示使用 INNER JOIN 的查询：

    ```sql
    SELECT *
    FROM table1 t1 INNER JOIN table2 t2 ON t1.id = t2.id;
    ```

2. 显示使用 LEFT OUTER JOIN 的查询：

    ```sql
    SELECT *
    FROM table1 t1 LEFT OUTER JOIN table2 t2 ON t1.id = t2.id;
    ```

3. 显示使用 RIGHT OUTER JOIN 的查询：

    ```sql
    SELECT *
    FROM table1 t1 RIGHT OUTER JOIN table2 t2 ON t1.id = t2.id;
    ```

4. 显示使用 FULL OUTER JOIN 的查询：

    ```sql
    SELECT *
    FROM table1 t1 FULL OUTER JOIN table2 t2 ON t1.id = t2.id;
    ```

5. 显示使用 LEFT SEMI JOIN 的查询：

    ```sql
    SELECT a.key, a.value
    FROM a LEFT SEMI JOIN b ON a.key = b.key;
    ```

6. 显示使用 CROSS JOIN 的查询：

    ```sql
    SELECT *
    FROM table1 t1 CROSS JOIN table2 t2;
    ```

7. 显示使用 JOIN 和 WHERE 子句的查询：

    ```sql
    SELECT a.val, b.val
    FROM a JOIN b ON a.key = b.key
    WHERE a.ds = '2009-07-07' AND b.ds = '2009-07-07';
    ```

8. 显示使用括号的复杂查询：

    ```sql
    SELECT a.val, b.val, c.val
    FROM (a JOIN b ON a.key = b.key) JOIN c ON b.key = c.key;
    ```

9. 显示使用 JOIN 和复杂表达式的查询（在 Hive 2.2.0+ 可用）：

    ```sql
    SELECT a.*
    FROM a JOIN b ON (a.id = b.id AND a.department = b.department);
    ```

10. 显示使用隐式 JOIN 符号的查询（在 Hive 0.13.0+ 可用）：

    ```sql
    SELECT *
    FROM table1 t1, table2 t2, table3 t3
    WHERE t1.id = t2.id AND t2.id = t3.id AND t1.zipcode = '02535';
    ```

11. 显示使用非限定列引用的查询（在 Hive 0.13.0+ 可用）：

    ```sql
    SELECT k1, v1, k2, v2
    FROM a JOIN b ON k1 = k2;
    ```

12. 显示使用 ON 子句中的复杂表达式的查询（在 Hive 2.2.0+ 可用）：
    ```sql
    SELECT a.*
    FROM a JOIN b ON (a.id = b.id AND a.department = b.department);
    ```

### Union

1. 使用 UNION ALL 进行简单的联合查询：

```sql
SELECT column1, column2
FROM table1
UNION ALL
SELECT column1, column2
FROM table2;
```

2. 使用 UNION DISTINCT 进行去重的联合查询：

```sql
SELECT column1, column2
FROM table1
UNION DISTINCT
SELECT column1, column2
FROM table2;
```

3. 使用 UNION 在一个查询中混合使用 ALL 和 DISTINCT：

```sql
SELECT column1, column2
FROM table1
UNION ALL
SELECT column1, column2
FROM table2
UNION DISTINCT
SELECT column1, column2
FROM table3;
```

4. 在 FROM 子句中嵌套使用 UNION ALL：

```sql
SELECT *
FROM (
    SELECT column1, column2
    FROM table1
    UNION ALL
    SELECT column1, column2
    FROM table2
) AS unionResult;
```

5. 在联合查询中应用 ORDER BY 和 LIMIT：

```sql
(SELECT column1 FROM table1 ORDER BY column1 LIMIT 10)
UNION
(SELECT column1 FROM table2 ORDER BY column1 LIMIT 10)
ORDER BY column1
LIMIT 20;
```

6. 使用列别名进行模式匹配：

```sql
INSERT OVERWRITE TABLE target_table
  SELECT name, id, category FROM source_table_1
  UNION ALL
  SELECT name, id, "Category159" as category FROM source_table_2;
```

7. 对列进行类型转换：

```sql
SELECT name, id, cast('2001-01-01' as date) as d FROM source_table_1
UNION ALL
SELECT name, id, cast(hiredate as date) as d FROM source_table_2;
```

### TABLE SAMPLE

1. 使用 BUCKET 和 OUT OF 语法对表进行采样：

```sql
SELECT *
FROM table_name TABLESAMPLE(BUCKET x OUT OF y ON colname) alias_name;
```

2. 使用 PERCENT 语法对数据进行块采样：

```sql
SELECT *
FROM table_name TABLESAMPLE(0.1 PERCENT) alias_name;
```

3. 使用 ByteLengthLiteral 语法对数据进行块采样：

```sql
SELECT *
FROM table_name TABLESAMPLE(100M) alias_name;
```

4. 使用 ROWS 语法对数据进行行数采样：

```sql
SELECT *
FROM table_name TABLESAMPLE(n ROWS) alias_name;
```

### Sub queries

1. 在 FROM 子句中使用简单子查询：

```sql
SELECT col
FROM (SELECT a+b AS col FROM t1) AS t2;
```

2. 在 FROM 子句中使用包含 UNION ALL 的子查询：

```sql
SELECT t3.col
FROM (
  SELECT a+b AS col
  FROM t1
  UNION ALL
  SELECT c+d AS col
  FROM t2
) AS t3;
```

3. 在 WHERE 子句中使用 IN 子查询：

```sql
SELECT *
FROM A
WHERE A.a IN (SELECT foo FROM B);
```

4. 在 WHERE 子句中使用 EXISTS 子查询：

```sql
SELECT A
FROM T1
WHERE EXISTS (SELECT B FROM T2 WHERE T1.X = T2.Y);
```
