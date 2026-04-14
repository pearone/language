import prompts from 'prompts';
import fs from 'fs';
import {switch_prompt_config, nacos_config} from './env-config.js';

let env = undefined;
let switch_config = switch_prompt_config;

while (env == undefined) {
    const {choice} = await prompts([
        {
            type: 'select',
            name: 'choice',
            message: '请选择要发布的环境',
            initial: 0,
            choices: switch_config.map((v) => {
                const target = nacos_config[v.value];
                const prefix = v.children?.length
                    ? ''
                    : `(${target.online_data_id})`;
                return {
                    title: `${v.name}${prefix}`,
                    value: v.value,
                };
            }),
        },
    ]);
    const selected = switch_config.find((v) => v.value === choice);
    if (selected.children) {
        switch_config = selected.children;
    } else {
        env = selected.value;
    }
}

fs.writeFileSync('/tmp/publish-env.txt', env);
