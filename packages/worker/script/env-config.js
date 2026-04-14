const nacos_config = {
    hive_test: {
        name: 'hive_test',
        group: 'XINGHUO',
        type: 'hive',
        online_data_id: 'test_hive-worker.js',
    },
    hive_gray: {
        name: 'hive_gray',
        group: 'XINGHUO',
        type: 'hive',
        online_data_id: 'gray_hive-worker.js',
    },
    hive_online: {
        name: 'hive_online',
        group: 'XINGHUO',
        type: 'hive',
        online_data_id: 'online_hive-worker.js',
    },
    mysql_test: {
        name: 'mysql_test',
        group: 'XINGHUO',
        type: 'mysql',
        online_data_id: 'test_mysql-worker.js',
    },
    mysql_gray: {
        name: 'mysql_gray',
        group: 'XINGHUO',
        type: 'mysql',
        online_data_id: 'gray_mysql-worker.js',
    },
    mysql_online: {
        name: 'mysql_online',
        group: 'XINGHUO',
        type: 'mysql',
        online_data_id: 'online_mysql-worker.js',
    },
};

const switch_prompt_config = [
    {
        name: `hive`,
        value: 'hive',
        children: [
            {
                name: 'test',
                value: 'hive_test',
            },
            {
                name: 'gray',
                value: 'hive_gray',
            },
            {
                name: 'online',
                value: 'hive_online',
            },
        ],
    },
    {
        name: 'mysql',
        value: 'mysql',
        children: [
            {
                name: 'test',
                value: 'mysql_test',
            },
            {
                name: 'gray',
                value: 'mysql_gray',
            },
            {
                name: 'online',
                value: 'mysql_online',
            },
        ],
    },
];

export {nacos_config, switch_prompt_config};
